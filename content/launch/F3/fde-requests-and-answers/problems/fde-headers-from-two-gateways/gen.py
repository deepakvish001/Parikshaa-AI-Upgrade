import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
VALUES = {
    "x-request-id": ["pune-71", "surat-9", "r-%d" % seed],
    "content-type": ["application/json", "text/html; charset=utf-8", "application/json; charset=utf-8"],
    "content-length": ["0", "57", "1204"],
    "retry-after": ["30", "Tue, 29 Dec 2026 06:30:00 GMT", "120"],
    "set-cookie": ["desk=a1; Path=/", "visit=7; Expires=Tue, 29 Dec 2026 06:30:00 GMT", "lang=hi"],
    "link": ["</flats?page=2>; rel=next", "</flats?page=9>; rel=last"],
    "vary": ["Accept", "Origin", "Accept-Encoding", ""],
    "via": ["1.1 pune", "1.1 surat"],
    "etag": ['"v7"', 'W/"v7"'],
    "x-note": ["", "a, b", "Zoë", "  two  words "],
}


def styled(name):
    return rng.choice([name, name.upper(), name.title(), name.title().replace("Etag", "ETag"), name.capitalize()])


print(t)
for _ in range(t):
    names = {"cookies": ["set-cookie", "set-cookie", "content-type", "via"], "single": ["content-type", "content-length", "retry-after", "vary"]}.get(kind, list(VALUES))
    pairs = []
    for _ in range(rng.randint(0, n)):
        name = rng.choice(names)
        value = rng.choice(VALUES[name])
        if rng.random() < 0.3:
            value = rng.choice([" ", "\t", "  "]) + value + rng.choice(["", " ", "\t "])
        pairs.append([styled(name), value])
    print(json.dumps({"headers": pairs}).replace("  ", " \\u0020"))
