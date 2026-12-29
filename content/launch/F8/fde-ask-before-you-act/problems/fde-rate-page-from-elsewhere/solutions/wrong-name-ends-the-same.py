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
    for _ in range(6):
        if not allowed(url, rules):
            return {"ok": False, "blocked": url}
        reply = web.get(url)
        if reply["status"] not in MOVED:
            return {"ok": True, "status": reply["status"], "url": url}
        url = urljoin(url, reply["to"])
    return {"ok": False, "why": "too many"}


def allowed(url, rules):
    if any(not "!" <= c <= "~" for c in url) or "\\" in url:
        return False
    part = urlsplit(url)
    if part.scheme != "https" or part.port not in (None, 443) or "@" in part.netloc:
        return False
    host = part.hostname.removesuffix(".")
    path = unquote(part.path) or "/"
    if "%" in path or "\\" in path or ".." in path.split("/"):
        return False
    for rule in rules:
        if rule["host"].startswith("*."):
            host_fits = host.endswith(rule["host"][1:])
        else:
            host_fits = host.endswith(rule["host"])
        if host_fits and (path == rule["path"] or path.startswith(rule["path"].rstrip("/") + "/")):
            return True
    return False


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        web = Web(case["pages"])
        answer = open_page(web, case["rules"], case["url"])
        print(json.dumps({"answer": answer, "fetched": web.fetched}, sort_keys=True))


main()
