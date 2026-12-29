import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
THINGS = ["Brass lamp", "Palm leaf book", "Clay toy", "\u0926\u0940\u092a\u0915", "Ivory comb", "Iron lock", "Toy cart"]
print(t)
for case in range(t):
    count = n if kind == "long" else rng.randint(0, n)
    size = rng.randint(1, 50 if kind == "long" else 5)
    calls = 0 if kind == "calm" else min(60, count // size + 2)
    arrivals = []
    for _ in range(calls):
        if kind == "flood":
            arrivals.append(rng.choice([0, 0, size + 1, 2 * size, 2 * size + 1]))
        elif kind == "steady":
            arrivals.append(rng.randint(1, max(1, size - 1)))
        else:
            arrivals.append(rng.choice([0, 0, 1, 1, 2, 3]))
    arrivals = [min(30, a) for a in arrivals]
    nos = rng.sample(range(1, 9999), count + sum(arrivals))
    rows = [{"no": "R-%d" % k, "title": rng.choice(THINGS)} for k in nos]
    late, at = [], count
    for a in arrivals:
        late.append(rows[at:at + a])
        at += a
    print(json.dumps({"size": size, "rows": rows[:count], "arrivals": late}))
