import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    top = rng.randint(3, 9) if kind != "wide" else rng.randint(20, 90)
    away = rng.choice([0, 2, 7, 30])

    def formats(hi, gap):
        lo = max(1, hi - rng.randint(1, 5))
        return [f for f in range(lo, hi + 1) if rng.random() > gap]

    server = formats(top, 0.15) or [top]
    machines = []
    for i in rng.sample(range(1, 100), rng.randint(0 if kind != "gaps" else 1, n)):
        hi = max(1, top - rng.choice([0, 0, 0, 0, 1, 2] if kind != "one" else [0]))
        gap = 0.25 if kind == "gaps" else 0.06
        reads = formats(hi, gap)
        if rng.random() < 0.8:
            reads = sorted(set(reads) | {max(1, top - 2), max(1, top - 1)})[-12:]
        fall = None
        if rng.random() < 0.6:
            fall = formats(max(1, hi - rng.choice([0, 1, 1, 2])), gap)
            if rng.random() < 0.8:
                fall = sorted(set(fall) | {max(1, top - 2)})[-12:]
        rng.shuffle(reads)
        seen = rng.choice([0, 0, 0, 1, away, away, away + 1, away + rng.randint(1, 200)])
        machines.append({"name": "TM-%02d" % i, "seen": seen, "reads": reads, "fallback": fall})
    if kind == "one" and machines:
        machines[0]["fallback"] = [max(1, top - 2)]
        machines[0]["seen"] = away
    rng.shuffle(server)
    print(json.dumps({"server": server, "machines": machines, "away_days": away}))
