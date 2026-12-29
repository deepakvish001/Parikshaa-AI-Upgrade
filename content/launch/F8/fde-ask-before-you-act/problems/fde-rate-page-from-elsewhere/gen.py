import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
RULES = [{"host": "rates.mandi.example", "path": "/daily"}, {"host": "*.mandi.example", "path": "/open"}, {"host": "millers.example", "path": "/"}, {"host": "millers.example", "path": "/dal/list"}]
GOOD = ["rates.mandi.example", "pune.mandi.example", "millers.example"]
ODD = ["badrates.mandi.example", "mandi.example", "rates.mandi.example.free-page.example", "free-page.example", "a.b.mandi.example", "xmandi.example", "xmillers.example"]
PATHS = ["/daily", "/daily/dal", "/open", "/open/oil", "/dal/list/3", "/daily/", "/open//x", ""]
BADPATHS = ["/daily-old", "/daily/../keys", "/daily/%2e%2e/keys", "/open%2f..%2fkeys", "/open/%252e%252e/keys", "/Daily", "/keys", "/openers", "/daily%2Fdal", "/open/..x", "/open/%5c", "/daily%"]


def address(clean):
    r = rng.random()
    scheme = "https" if clean or r > 0.1 else rng.choice(["http", "HTTPS", "ftp"])
    host = rng.choice(GOOD if clean or rng.random() < 0.65 else ODD)
    if rng.random() < 0.12:
        host = host.upper()
    if rng.random() < 0.1:
        host += "."
    if not clean and rng.random() < 0.1:
        host = rng.choice(["rates.mandi.example@" + host, "user:key1@" + host])
    if rng.random() < 0.15:
        host += rng.choice([":443", ":443", ":8443", ":80"])
    path = rng.choice(PATHS if clean or rng.random() < 0.6 else BADPATHS)
    tail = rng.choice(["", "", "", "?day=5", "#top", "?next=/../x"])
    url = scheme + "://" + host + path + tail
    if not clean and rng.random() < 0.05:
        url = rng.choice([url + "\\x", "https://free-page.example\\@rates.mandi.example/daily", url + "\t", url + "é"])
    return url


print(t)
for _ in range(t):
    rules = rng.sample(RULES, rng.randint(0 if rng.random() < 0.05 else 1, len(RULES)))
    if kind == "moves":
        rules = RULES
    pages = {}
    url = first = address(rng.random() < (0.9 if kind == "moves" else 0.5))
    for i in range(rng.randint(0, n)):
        if url in pages:
            break
        to = address(rng.random() < (0.9 if kind == "moves" else 0.55))
        r = rng.random()
        if r < 0.3:
            to = rng.choice(PATHS[:6] + BADPATHS)
        elif r < 0.38:
            to = "//" + rng.choice(GOOD + ODD) + rng.choice(PATHS[:4])
        pages[url] = {"status": rng.choice([301, 302, 303, 307, 308]), "to": to}
        nxt = to
        if to.startswith("//"):
            nxt = "https:" + to
        elif to.startswith("/"):
            nxt = "/".join(url.split("/")[:3]).split("?")[0].split("#")[0] + to
        url = nxt
    if url not in pages and rng.random() < 0.8:
        pages[url] = {"status": rng.choice([200, 200, 200, 304, 500])}
    print(json.dumps({"rules": rules, "url": first, "pages": pages}))
