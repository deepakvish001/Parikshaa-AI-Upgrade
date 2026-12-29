import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    hard = rng.choice([10, 20, 50, 1000]) if kind != "big" else 10 ** 9
    soft = rng.choice([hard, max(1, hard * 8 // 10), max(1, hard // 2), 1])
    unit = max(1, hard // 10)
    days = ["2027-03-%02d" % d for d in range(1, 5)]
    events, at, late = [], 0, []
    for _ in range(rng.randint(0 if n < 50 else n // 2, n)):
        if late and rng.random() < 0.5:
            events.append(["cost", late.pop(0 if rng.random() < 0.7 else -1), rng.choice([0, unit, 2 * unit, 3 * unit, rng.randint(0, unit * 4)])])
            continue
        if rng.random() < (0.3 if kind == "midnight" else 0.08):
            at = min(3, at + 1)
        events.append(["ask", days[at], rng.choice([unit, 2 * unit, 5 * unit, rng.randint(1, unit * 6)])])
        late.append(days[at])
        if kind != "midnight" and rng.random() < 0.7:
            events.append(["cost", late.pop(), rng.choice([unit, 2 * unit, rng.randint(0, unit * 3)])])
    print(json.dumps({"soft": soft, "hard": hard, "events": events[:1000]}))
