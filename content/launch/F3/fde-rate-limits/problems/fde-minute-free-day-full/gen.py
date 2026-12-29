import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, k, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    per_minute = rng.choice([3, 5, 10, 40, 100])
    per_day = rng.choice([per_minute, per_minute * 2 + 1, per_minute * 4, per_minute * 7 + 2]) if kind != "wide" else rng.randint(100, 1000000)
    if kind == "wide":
        per_minute = rng.randint(100, 1000000)
    asks = []
    now = 86400 * rng.randint(0, 20) + rng.choice([0, 100, 18 * 3600 + 1700, 66600 - 90, 86400 - 90])
    for _ in range(rng.randint(1, k)):
        if kind == "midnight":
            step = rng.choice([0, 1, 5, 20, 30, 59, 60, 61, 19700, 20000, 66000])
        elif kind == "minute":
            step = rng.choice([0, 0, 1, 3, 7, 15, 30, 60])
        else:
            step = rng.choice([0, 1, 10, 50, 60, 3600, 40000, 86400])
        now += step
        if rng.random() < 0.25:
            now += -now % 60
        elif rng.random() < 0.1:
            now += (66600 - now) % 86400
        top = min(per_minute, per_day)
        asks.append([now, rng.choice([1, 1, 2, rng.randint(1, top), rng.randint(1, top), top]) if top > 1 else 1])
    print(json.dumps({"per_minute": per_minute, "per_day": per_day, "asks": asks}))
