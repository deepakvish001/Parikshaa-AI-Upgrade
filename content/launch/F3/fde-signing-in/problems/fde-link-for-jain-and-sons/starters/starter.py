import json
from urllib.parse import quote, unquote_plus


def canonical_query(query):
    # TODO: bring the query into the service's fixed form
    return query


def main():
    for _ in range(int(input())):
        print(json.dumps(canonical_query(json.loads(input()))))


main()
