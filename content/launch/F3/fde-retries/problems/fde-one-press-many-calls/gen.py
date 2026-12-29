import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["till", "connector", "network box", "relay", "last box"]
print(t)
for _ in range(t):
    count = rng.randint(2 if kind != "mix" else 1, 5 if n > 100 else 4)
    layers, product = [], 1
    for i in range(count):
        most = max(1, min(10 if n > 100 else 4, n // product))
        tries = rng.randint(1, most) if kind != "big" else max(1, min(most, rng.randint(4, 7)))
        product *= tries
        layers.append({"name": NAMES[i], "tries": tries, "timeout": rng.randint(1, 12), "wait": rng.choice([0, 0, 1, 2, 5])})
    length = None
    for x in reversed(layers):
        if length is not None:
            y = rng.random()
            if kind == "patient" and y < 0.7:
                x["timeout"] = min(120, length + rng.randint(0, 5))
            elif y < 0.25:
                x["timeout"] = min(120, max(1, length + rng.choice([-1, 0, 1])))
            elif y < 0.6 or kind == "hasty":
                x["timeout"] = max(1, min(120, rng.randint(1, length)))
        elif kind == "big":
            x["timeout"] = rng.randint(1, 120)
        if rng.random() < 0.2:
            x["wait"] = min(60, x["timeout"])
        one = x["timeout"] if length is None else min(x["timeout"], length)
        length = one * x["tries"] + x["wait"] * (x["tries"] - 1)
    print(json.dumps(layers))
