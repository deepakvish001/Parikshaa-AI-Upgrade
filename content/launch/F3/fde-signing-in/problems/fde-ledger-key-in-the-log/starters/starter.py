import json
from urllib.parse import unquote


def clean_request(url, headers):
    # TODO: move the key from the link into a header
    return url, headers


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        url, headers = clean_request(case["url"], case["headers"])
        print(json.dumps({"url": url, "headers": headers}, sort_keys=True))


main()
