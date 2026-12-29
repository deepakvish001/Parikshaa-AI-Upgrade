import sys
import json
from urllib.parse import unquote, urljoin, urlsplit

MOVED = {301, 302, 303, 307, 308}


class Web:
    """The outside world: a few pages, and a list of what was fetched."""

    def __init__(self, pages):
        self.pages, self.fetched = pages, []

    def get(self, url):
        self.fetched.append(url)
        if len(self.fetched) > 50:
            sys.exit("more than 50 fetches: do you count the redirects?")
        return dict(self.pages.get(url, {"status": 404}))


def open_page(web, rules, url):
    # TODO: check every address before it is fetched
    return {"ok": True, "status": web.get(url)["status"], "url": url}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        web = Web(case["pages"])
        answer = open_page(web, case["rules"], case["url"])
        print(json.dumps({"answer": answer, "fetched": web.fetched}, sort_keys=True))


main()
