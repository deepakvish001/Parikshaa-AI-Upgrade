import json
import re
from urllib.parse import urljoin

FORM = re.compile(r"([A-Za-z][A-Za-z0-9+.-]*)://([^/?#]*)([^?#]*)(.*)")


def plain(path):
    out, i = bytearray(), 0
    while i < len(path):
        if re.fullmatch(r"%[0-9A-Fa-f]{2}", path[i:i + 3]):
            out.append(int(path[i + 1:i + 3], 16))
            i += 3
        else:
            out += path[i].encode()
            i += 1
    return out.decode("utf-8", "replace")


def fine(url, rules):
    if any(not 33 <= ord(c) <= 126 or c == "\\" for c in url):
        return False
    m = FORM.fullmatch(url)
    if not m or m[1].lower() != "https" or "@" in m[2]:
        return False
    host, colon, port = m[2].partition(":")
    if colon and port and int(port) != 443:
        return False
    names = host.lower().split(".")
    if len(names) > 1 and names[-1] == "":
        names.pop()
    path = plain(m[3]) or "/"
    parts = path.split("/")
    if "%" in path or "\\" in path or ".." in parts:
        return False
    for rule in rules:
        want = rule["host"].split(".")
        if want[0] == "*":
            ok = len(names) >= len(want) and names[len(names) - len(want) + 1:] == want[1:]
        else:
            ok = names == want
        below = rule["path"].split("/") if rule["path"] != "/" else [""]
        if ok and parts[:len(below)] == below:
            return True
    return False


def play(case):
    url, fetched = case["url"], []
    while True:
        if not fine(url, case["rules"]):
            return {"answer": {"ok": False, "blocked": url}, "fetched": fetched}
        fetched.append(url)
        reply = case["pages"].get(url, {"status": 404})
        if reply["status"] not in (301, 302, 303, 307, 308):
            return {"answer": {"ok": True, "status": reply["status"], "url": url}, "fetched": fetched}
        if len(fetched) == 6:
            return {"answer": {"ok": False, "why": "too many"}, "fetched": fetched}
        url = urljoin(url, reply["to"])


for _ in range(int(input())):
    print(json.dumps(play(json.loads(input())), sort_keys=True))
