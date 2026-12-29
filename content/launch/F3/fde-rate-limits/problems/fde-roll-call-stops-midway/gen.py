import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Retry-After", "RateLimit-Remaining", "RateLimit-Reset", "Server-Time"]


def spell(name):
    return rng.choice([name, name, name.lower(), name.upper(), "".join(rng.choice([c.lower(), c.upper()]) for c in name)])


def text(v):
    return rng.choice(["%d", "%d", "%d", " %d", "%d ", " %d "]) % v


print(t)
for _ in range(t):
    replies = []
    for _ in range(rng.randint(1, n)):
        now = rng.randint(0, 2000) if kind == "small" else 1798000000 + rng.randint(0, 900000)
        drift = rng.choice([0, 0, 1, -1, 45, -45, 200, -200, 3600]) if kind != "clock" else rng.choice([-600, -90, -5, 5, 90, 600])
        h = {}
        if rng.random() < (0.05 if kind == "clock" else 0.25):
            h["Retry-After"] = rng.choice([0, 1, 5, 30, 90, 600])
        if rng.random() < 0.85:
            h["RateLimit-Remaining"] = rng.choice([0, 0, 0, 1, 2, 10, 100])
        if rng.random() < 0.8:
            h["RateLimit-Reset"] = max(0, now + rng.choice([-30, -1, 0, 1, 2, 17, 59, 60, 3000]))
        if rng.random() < (0.9 if kind == "clock" else 0.7):
            h["Server-Time"] = now
        items = list(h.items())
        rng.shuffle(items)
        headers = {spell(k): text(v) for k, v in items}
        if rng.random() < 0.5:
            headers[rng.choice(["Content-Type", "X-Trace", "RateLimit-Limit"])] = rng.choice(["application/json", "0", "120", ""])
        status = rng.choice([200, 200, 202, 429, 429, 503, 500, 404])
        replies.append({"status": status, "headers": headers, "got_at": max(0, now + drift)})
    print(json.dumps({"replies": replies}))
