import json
from urllib.parse import quote, quote_plus


def search_link(base, path, params):
    def texts(value):
        if value is None:
            return []
        if isinstance(value, bool):
            return ["true" if value else "false"]
        if isinstance(value, list):
            return [str(item) for item in value]
        return [str(value)]

    link = base.rstrip("/")
    for part in path:
        link += "/" + quote(part, safe="")
    pairs = []
    for name, value in params:
        for text in texts(value):
            pairs.append(quote_plus(name) + "=" + quote_plus(text))
    return link + ("?" + "&".join(pairs) if pairs else "")


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps({"link": search_link(case["base"], case["path"], case["params"])}, sort_keys=True))


main()
