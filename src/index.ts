import middy from '@middy/core';
import { parser } from '@aws-lambda-powertools/parser/middleware';
import { APIGatewayProxyEventV2Schema } from '@aws-lambda-powertools/parser/schemas';

// TS2883 is raised on this exported symbol
export const myHandler = middy()
  .use(parser({ schema: APIGatewayProxyEventV2Schema, safeParse: true }))
  .handler(async (event) => {
    return { statusCode: 200 };
  });
