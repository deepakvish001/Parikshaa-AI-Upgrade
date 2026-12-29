import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    workers = ["W%d" % i for i in range(1, rng.randint(1, max(2, n // 3)) + 1)]
    start = {w: rng.choice([0, 480, 1200, 95000]) for w in workers if rng.random() < 0.5}
    batches = []
    for b in range(rng.randint(1, 2 if n < 10 else 6)):
        lines = [{"worker": rng.choice(workers), "minutes": rng.choice([30, 60, 60, 90, 600])} for _ in range(rng.randint(0, n))]
        if kind == "alike" and lines:
            lines = [dict(rng.choice(lines[:2])) for _ in lines]
        batches.append({"batch": "OT-%d" % (b + 1), "lines": lines})
    runs = []
    for b, batch in enumerate(batches):
        mine = [{"batch": b, "cut": rng.randint(0, min(100, 2 * len(batch["lines"]) + 1)) if kind == "far" else rng.randint(0, min(5, len(batch["lines"])))} for _ in range({"calm": 0, "mix": rng.randint(0, 2), "alike": rng.randint(0, 2), "cuts": 4, "far": 3}[kind])]
        mine += [{"batch": b, "cut": None} for _ in range(1 if kind == "cuts" else rng.randint(1, 2))]
        runs.append(mine)
    order = []
    while any(runs) and len(order) < 30:
        order.append(rng.choice([r for r in runs if r]).pop(0))
    print(json.dumps({"start": start, "batches": batches, "runs": order}))
