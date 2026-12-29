import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["pav", "plum cake", "khari", "bun", "nankhatai", "rusk", "sandwich loaf", "cream roll", "jeera biscuit", "garlic bread", "Pav", "éclair", "veg puff", "brownie"]


def text(q):
    s = str(abs(q))
    if len(s) > 3 and rng.random() < 0.7:
        s = s[:-3] + "," + s[-3:]
    s = ("-" if q < 0 else "") + s
    return rng.choice(["", "", " "]) + s + rng.choice(["", "", " "])


print(t)
for _ in range(t):
    pool = rng.sample(names, rng.randint(2, len(names) if kind != "ties" else 6))
    rows = []
    for _ in range(rng.randint(0, n)):
        x = rng.random()
        if kind == "ties":
            q = rng.choice([1, 2, 5, 10])
        elif kind == "back":
            q = rng.choice([1, 1, -1]) * rng.randint(1, 130)
        elif x < 0.1:
            q = -rng.randint(1, 40)
        else:
            q = rng.randint(1, rng.choice([9, 99, 999, 1600]))
        rows.append({"item": rng.choice(pool), "qty": text(q)})
    print(json.dumps({"top": rng.randint(1, 10), "rows": rows}))
