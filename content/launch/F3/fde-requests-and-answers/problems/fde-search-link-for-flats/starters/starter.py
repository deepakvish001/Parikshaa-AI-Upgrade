import json
from urllib.parse import quote


def search_link(base, path, params):
    # TODO: encode every piece, then join
    return base + "/" + "/".join(path)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps({"link": search_link(case["base"], case["path"], case["params"])}, sort_keys=True))


main()
