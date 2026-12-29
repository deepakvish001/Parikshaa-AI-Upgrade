import json
from urllib.parse import unquote


def clean_request(url, headers):
    base, _, query = url.partition("?")
    kept, key = [], ""
    for piece in query.split("&"):
        name, _, value = piece.partition("=")
        if name.lower() == "api_key":
            key = unquote(value)
        else:
            kept.append(piece)
    headers = dict(headers)
    if key and "authorization" not in [name.lower() for name in headers]:
        headers["Authorization"] = "Bearer " + key
    from urllib.parse import parse_qsl, urlencode
    rest = urlencode(parse_qsl("&".join(kept)))
    return (base + "?" + rest if rest else base), headers


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        url, headers = clean_request(case["url"], case["headers"])
        print(json.dumps({"url": url, "headers": headers}, sort_keys=True))


main()
