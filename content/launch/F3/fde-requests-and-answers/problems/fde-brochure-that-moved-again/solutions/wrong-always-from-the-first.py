import sys
import json
from urllib.parse import urljoin, urlsplit


class Client:
    """Plays every server: it answers from the case's pages and writes down each call."""

    def __init__(self, pages):
        self.pages, self.calls = pages, []

    def get(self, url, key):
        self.calls.append([url, key is not None])
        if len(self.calls) > 1000:
            sys.exit("more than 1000 calls: does your walk end?")
        return dict(self.pages.get(url, {"status": 404}))


def fetch(client, url, key, limit):
    first = urlsplit(url)[:2]
    called = []
    while True:
        answer = client.get(url, key if urlsplit(url)[:2] == first else None)
        called.append(url)
        end = None
        if answer["status"] not in (301, 302, 303, 307, 308):
            end = "done"
        elif not answer.get("location"):
            end = "lost"
        else:
            following = urljoin((called or [url])[0], answer["location"])
            if following in called:
                end = "loop"
            elif len(called) > limit:
                end = "too many"
        if end:
            return {"result": end, "status": answer["status"], "url": url}
        url = following


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = Client(case["pages"])
        result = fetch(client, case["url"], "the-portal-key", case["limit"])
        print(json.dumps({**result, "calls": client.calls}, sort_keys=True))


main()
