import json
from urllib.parse import quote, unquote_plus


def canonical_query(query):
    fields = []
    for piece in query.split("&"):
        if not piece:
            continue
        name, _, value = piece.partition("=")
        from urllib.parse import unquote
        name, value = unquote(name), unquote(value)
        if name != "sig":
            fields.append((quote(name, safe=""), quote(value, safe="")))
    return "&".join(name + "=" + value for name, value in sorted(fields))


def main():
    for _ in range(int(input())):
        print(json.dumps(canonical_query(json.loads(input()))))


main()
