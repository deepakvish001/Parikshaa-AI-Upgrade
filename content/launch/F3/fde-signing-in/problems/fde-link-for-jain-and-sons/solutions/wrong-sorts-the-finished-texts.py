import json
from urllib.parse import quote, unquote_plus


def canonical_query(query):
    fields = []
    for piece in query.split("&"):
        if not piece:
            continue
        name, _, value = piece.partition("=")
        name, value = unquote_plus(name), unquote_plus(value)
        if name != "sig":
            fields.append((quote(name, safe=""), quote(value, safe="")))
    return "&".join(sorted(name + "=" + value for name, value in fields))


def main():
    for _ in range(int(input())):
        print(json.dumps(canonical_query(json.loads(input()))))


main()
