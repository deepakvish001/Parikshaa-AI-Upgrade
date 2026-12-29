import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
LO, HI = 1420070400, 2082758400
for _ in range(t):
    names = rng.sample(["TC-04", "TC-11", "MC-2", "Loader 7", "क्रेन-3", "SG-LIFT", "DX-9"], rng.randint(1, 5))
    base = rng.randint(LO + 10**6, HI - 10**6)
    messages = []
    for i in range(rng.randint(0, n)):
        s = base + rng.randint(-500, 500) if kind != "wide" else rng.randint(LO, HI - 1)
        if kind == "ends" and rng.random() < 0.6:
            s = rng.choice([LO, LO - 1, HI - 1, HI, 0, 1])
        ms = s * 1000 + rng.choice([0, 1, 999, rng.randint(0, 999)])
        v = rng.choice([s, ms])
        if rng.random() < (0.5 if kind == "broken" else 0.15):
            v = rng.choice([None, "", "n/a", 0, "0", 86400, 10**16, 4102444800])
        elif rng.random() < 0.3:
            v = str(v)
        messages.append({"machine": rng.choice(names), "ts": v})
    print(json.dumps({"messages": messages}))
