import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    wagons = []
    gap = rng.choice({"mix": [0, 0, 0.2, 0.5], "silent": [0.6, 0.9, 1], "zero": [0, 0.2], "loads": [0, 0.05]}[kind])
    for i in range(rng.randint(1, n)):
        w = {"no": "BX-%d" % (52000 + i)}
        for name, some in (("late_min", [0, 0, 14, 15, 16, 17, rng.randint(0, 90), rng.randint(0, 5000)]), ("tonnes", [0, 58, 59, 60, rng.randint(0, 90)])):
            if kind == "zero":
                some = [0, 0, 0, 1, 15, 16]
            p = gap if name == "late_min" else (0.05 if kind in ("loads", "mix") and rng.random() < 0.5 else 0)
            if kind == "silent" and name == "tonnes":
                p = rng.choice([0, 0.3])
            if rng.random() < p:
                if rng.random() < 0.5:
                    w[name] = None
            else:
                w[name] = rng.choice(some)
        wagons.append(w)
    print(json.dumps(wagons))
