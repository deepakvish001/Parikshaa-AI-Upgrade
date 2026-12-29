import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import datetime, timezone
seed, t, kind = A[0], A[1], A[2]


def text(s):
    return datetime.fromtimestamp(s, timezone.utc).strftime("%a, %d %b %Y %H:%M:%S GMT")


BAD = ["", " ", "soon", "-5", "2.5", "1m", "+30", "tomorrow at nine", "2026-12-29 09:00:00", "Tue, 31 Feb 2026 09:00:00 GMT", "Thu, 31 Sep 2026 10:30:00 GMT",
       "Mon, 29 Feb 2027 08:00:00 GMT", "Tue, 29 Dec 2026", "Tue, 29 Dec 2026 25:00:00 GMT", "120 seconds", "PT2M", "null"]
print(t)
for _ in range(t):
    theirs = rng.randint(1700000000, 1900000000)
    if rng.random() < 0.2:
        theirs = rng.choice([1772323199, 1830297599, 1798761599, 1835395199])
    headers = {"content-type": "application/json"}
    x = rng.random()
    part = {"mix": (0.25, 0.8, 0.92), "dates": (0.05, 1, 1), "bad": (0.1, 0.3, 0.9)}[kind]
    if x < part[0]:
        s = str(rng.choice([0, 1, 30, 120, 3600, rng.randint(0, 100000)]))
        headers["retry-after"] = rng.choice([s, s, " " + s, s + " ", "00" + s])
    elif x < part[1]:
        s = text(theirs + rng.choice([-1, 0, 1, -86400, 60, 420, 3600, rng.randint(-50000, 200000)]))
        headers["retry-after"] = rng.choice([s, s, s, " " + s])
    elif x < part[2]:
        headers["retry-after"] = rng.choice(BAD)
    if rng.random() < 0.75:
        headers["date"] = text(theirs)
    now = theirs + rng.choice([0, -420, 420, -5, 3, rng.randint(-90000, 90000)])
    print(json.dumps({"headers": headers, "now": now}))
