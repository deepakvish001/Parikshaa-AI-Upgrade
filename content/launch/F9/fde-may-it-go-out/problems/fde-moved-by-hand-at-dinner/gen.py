import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = n if kind == "big" else rng.randint(0, n)
    minutes = rng.choice([1, 2, 3, 5, 10, 30]) if kind != "big" else rng.choice([15, 30, 60])
    need = rng.choice([1, 1, 2, 3]) if kind != "big" else rng.choice([5, 20])
    gap = rng.choice([0, 10, 20, 25, 33, 50])
    at, events = rng.randint(0, 700), []
    rain = 0
    for i in range(size):
        if kind == "crowd":
            at += rng.choice([0, 0, 0, 1, 2])
        elif kind == "big":
            at += rng.random() < 600 / size
        else:
            at += rng.choice([0, 1, 1, 2, minutes, minutes - 1, 7])
        if at > 1439:
            break
        if rng.random() < 0.08:
            rain = rng.choice([0, 0.5, 0.8])
        by = rng.choice(["new", "old"])
        if kind == "quiet" and rng.random() < 0.6:
            by = "new"
        bad = rain if kind == "rain" else 0.5 if by == "new" else 0.25
        events.append({"at": at, "by": by, "moved": rng.random() < bad})
    print(json.dumps({"events": events, "minutes": minutes, "need": need, "gap": gap}))
