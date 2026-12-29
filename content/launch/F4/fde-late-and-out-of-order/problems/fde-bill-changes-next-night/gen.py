import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, nights, n, kind = A[0], A[1], A[2], A[3], A[4]
names = ["GA-03", "KL-08", "MH-43", "TN-07", "मछली-9"]
print(t)
for _ in range(t):
    trucks = rng.sample(names, rng.randint(1, 2 if n < 40 else 5))
    base, k = rng.randint(1, 30), rng.randint(1, nights) if n < 40 else nights
    seen, plan = {}, [[] for _ in range(k)]
    for _ in range(rng.randint(0, n) if n < 40 else n):
        if seen and rng.random() < (0.3 if kind == "again" else 0.08):
            (truck, day, minute), door = rng.choice(list(seen.items()))
        else:
            truck, day = rng.choice(trucks), base + rng.randrange(max(1, (k + 1) // 2))
            minute = rng.choice([0, 1439, 600, 601, 610, 640]) if rng.random() < 0.3 else rng.randint(0, 1439)
            door = seen.setdefault((truck, day, minute), rng.choice(["open", "shut"]))
        first = min(k - 1, day - base)
        at = rng.randint(first, k - 1) if kind == "late" or rng.random() < 0.5 else first
        plan[at].append({"truck": truck, "day": day, "minute": minute, "door": door})
    locked, out = 0, []
    for i, events in enumerate(plan):
        if kind != "open" and rng.random() < (0.7 if kind == "late" else 0.4):
            locked = max(locked, base + i - rng.choice([1, 1, 2, 3]))
        out.append({"locked": locked, "events": events})
    print(json.dumps({"nights": out}))
