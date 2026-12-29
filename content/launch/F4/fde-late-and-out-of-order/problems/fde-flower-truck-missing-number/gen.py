import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    wait = rng.choice([1, 3, 5, 10])
    give_up = rng.choice([1, 4, 8, 20])
    total = rng.randint(1, n) if n < 60 else n
    lost = {"lossy": 0.35, "gaps": 0.6}.get(kind, 0.12)
    now, plan = 0, []
    for k in range(1, total + 1):
        now += rng.choice([0, 1, 1, 2, 4])
        if rng.random() >= lost:
            plan.append((now + (rng.randint(0, 2 * wait + 2) if rng.random() < 0.3 else 0), rng.random(), k))
        elif rng.random() < 0.6:
            plan.append((now + wait + rng.randint(0, give_up + 6), rng.random(), k))
        if rng.random() < 0.1:
            plan.append((now + rng.randint(0, 30), rng.random(), k))
    step = 1 if kind == "often" else rng.choice([1, 2, 5])
    end = now + (rng.choice([0, wait + give_up + 5]) if n < 60 else 40)
    for s in range(step, end + 1, step if n < 60 else 7):
        plan.append((s, rng.random(), 0))
    events = [[a, k] if k else [a] for a, _, k in sorted(plan)]
    print(json.dumps({"wait": wait, "give_up": give_up, "events": events[:2000]}))
