import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = rng.randint(0, n) if kind != "full" else n
    people = [rng.choice(["AM", "BK", "Z", "am"]) + "-" + str(rng.randint(1, 300)) for _ in range(rng.randint(1, 4 if n < 50 else 60))]
    top = 3 if n < 50 else rng.choice([20, 200, 9999])
    good = {"mix": 0.35, "full": 0.3, "bad": 0.08, "fine": 0.9}[kind]
    tries = []
    while len(tries) < size:
        who = None if rng.random() < 0.08 else rng.choice(people)
        order = rng.randint(1, top)
        for _ in range(rng.choice([1, 1, 2, 3, 6]) if rng.random() < 0.5 else 1):
            result = "ok" if rng.random() < good else rng.choice(["refused", "timeout"])
            tries.append({"client": who, "order": order, "result": result})
    print(json.dumps({"tries": tries[:size]}))
