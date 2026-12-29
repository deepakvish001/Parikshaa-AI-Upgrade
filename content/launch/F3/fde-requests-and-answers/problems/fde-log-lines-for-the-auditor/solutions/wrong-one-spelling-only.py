import json
import re

PRIVATE = {"name", "phone", "email", "pan", "token", "key"}


def safe_copy(request):
    def header(name, value):
        low = {"Authorization": "authorization", "Cookie": "cookie", "X-Api-Key": "x-api-key"}.get(name, name)
        if low == "authorization":
            words = value.split()
            return words[0] + " ***" if len(words) > 1 else "***"
        return "***" if low in ("cookie", "x-api-key") else value

    def piece(text):
        name, equals, _ = text.partition("=")
        return name + "=***" if equals and name.lower() in PRIVATE else text

    def walk(value):
        if isinstance(value, dict):
            return {k: "***" if k.lower() in PRIVATE and v is not None else walk(v) for k, v in value.items()}
        if isinstance(value, list):
            return [walk(v) for v in value]
        if isinstance(value, str):
            return re.sub(r"[0-9]{10,}", "***", value)
        return value

    start, mark, query = request["url"].partition("?")
    body = request["body"]
    if body is not None:
        try:
            data = json.loads(body)
        except ValueError:
            data = None
        if isinstance(data, (dict, list)):
            body = walk(data)
        else:
            body = "<%d bytes>" % len(body.encode("utf-8"))
    return {
        "method": request["method"],
        "url": start + mark + "&".join(piece(p) for p in query.split("&")),
        "headers": [[name, header(name, value)] for name, value in request["headers"]],
        "body": body,
    }


def main():
    for _ in range(int(input())):
        print(json.dumps(safe_copy(json.loads(input())), sort_keys=True))


main()
