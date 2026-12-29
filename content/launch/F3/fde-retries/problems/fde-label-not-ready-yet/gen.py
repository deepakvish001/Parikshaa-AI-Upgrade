import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, kind = A[0], A[1], A[2]
print(t)
for _ in range(t):
    first = rng.randint(1, 4)
    top = rng.randint(first, 30)
    long = {"mix": 40, "slow": 120, "moving": 15, "long": 600}[kind]
    states = [["queued", rng.randint(0, long)]]
    if kind == "moving":
        for w in ("making", "queued", "making"):
            states.append([w, rng.randint(1, long)])
    elif rng.random() < 0.8:
        states.append(["making", rng.randint(0, long)])
    if rng.random() < 0.8:
        states.append([rng.choice(["ready", "ready", "ready", "failed"]), 0])
    if kind == "long":
        top = rng.randint(20, 300)
    patience = rng.choice([0, 1, first, first + 1, 3 * first, 20, 45, 60, rng.randint(0, 3 * long)])
    if kind == "long":
        patience = rng.randint(500, 2000)
    print(json.dumps({"first": first, "top": top, "patience": patience, "states": states}))
