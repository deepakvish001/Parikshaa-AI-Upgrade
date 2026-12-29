import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
names = ["B-31", "B-32", "B-33", "B-34", "hand", "Śārada"]
for _ in range(t):
    rows = [("KN-%d" % i, "2025-0%d-28" % m) for i in range(1, rng.randint(1, max(1, n // 6)) + 1) for m in (1, 2)]
    if kind == "few":
        rows = rows[:2]
    bad = rng.sample(names[:4], rng.choice([1, 1, 2, 3] if kind != "one" else [1]))
    if rng.random() < 0.05:
        bad = ["B-99"]
    state = {r: rng.choice([None, 0, rng.randint(1, 20), rng.randint(1, 999999)]) for r in rows}
    log = []
    for _ in range(rng.randint(0, n)):
        r = rng.choice(rows)
        new = rng.choice([0, rng.randint(1, 20), rng.randint(1, 20), rng.randint(1, 999999)])
        if state[r] is not None and rng.random() < 0.2:
            new = None
        batch = rng.choice(names)
        if rng.random() < (0.6 if kind == "few" else 0.35):
            batch = rng.choice(bad)
        log.append({"batch": batch, "meter": r[0], "day": r[1], "old": state[r], "new": new})
        state[r] = new
    print(json.dumps({"log": log, "bad": bad}))
