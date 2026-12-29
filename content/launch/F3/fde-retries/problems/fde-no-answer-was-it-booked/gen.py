import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, kind = A[0], A[1], A[2]
print(t)
for i in range(t):
    lag = rng.randint(1, 60 if kind == "late" else 10)
    calls = []
    for _ in range(rng.randint(1, 5)):
        x = rng.random()
        if x < (0.75 if kind != "mix" else 0.5):
            done = rng.random() < (0.35 if kind != "never" else 0.1)
            calls.append({"status": rng.choice([0, 0, 500, 502, 504]), "done": done, "shows": rng.choice([0, lag, lag, rng.randint(0, lag)]) if done else 0})
        elif x < 0.85:
            calls.append({"status": rng.choice([429, 503]), "done": False, "shows": 0})
        elif x < 0.95:
            calls.append({"status": 201, "done": True, "shows": rng.randint(0, lag)})
        else:
            calls.append({"status": rng.choice([400, 401, 404, 409, 422, 501]), "done": False, "shows": 0})
    tries = rng.choice([len(calls), rng.randint(1, 10), max(1, len(calls) - 1)])
    finds = [rng.choice([0, 0, 0, 1, 2]) for _ in calls]
    print(json.dumps({"ref": "TEA-%d" % (100 + i), "lag": lag, "tries": tries, "old": rng.choice([0, 0, 1, 2]), "calls": calls, "finds": finds}))
