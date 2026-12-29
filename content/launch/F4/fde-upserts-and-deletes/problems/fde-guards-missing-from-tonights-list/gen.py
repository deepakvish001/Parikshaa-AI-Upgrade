import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SITES = ["Airport", "Mall", "Port", "बैंक"]
print(t)
for _ in range(t):
    sites = SITES[: rng.randint(1, 4)]
    few = rng.choice([0, 1, 1, 2]) if n < 50 else rng.choice([0, 2, 5])
    percent = rng.choice([0, 10, 20, 25, 50])
    true = {"G%d" % i: rng.choice(sites) for i in range(1, rng.randint(0 if kind == "mix" else 2, n) + 1)}
    workers, nxt, nights, short = dict(true), len(true) + 1, [], None
    for _ in range(rng.randint(1 if kind == "mix" else 3, 6 if n < 200 else 12)):
        for code in list(true):
            if rng.random() < 0.04:
                del true[code]
            elif rng.random() < (0.25 if kind == "moves" else 0.05):
                true[code] = rng.choice(sites)
        for _ in range(rng.randint(0, 2)):
            if len(true) < 400:
                true["G%d" % nxt] = rng.choice(sites)
                nxt += 1
        listed = dict(true)
        asked = []
        if short and rng.random() < (1 if kind == "yes" else 0.6):
            asked = [short] if rng.random() < 0.9 else list(sites)
        elif rng.random() < 0.15:
            asked = [rng.choice(sites)]
        if rng.random() < (0.75 if kind in ("yes", "short") else 0.35):
            again = short is not None and rng.random() < (0.9 if kind == "yes" else 0.6)
            short = short if again else rng.choice(sites)
            keep = rng.choice([0, 0.3, 0.6, 0.8])
            listed = {c: s for c, s in listed.items() if s != short or rng.random() < keep}
        else:
            short = None
        nights.append({"list": listed, "approved": asked})
    print(json.dumps({"few": few, "percent": percent, "workers": workers, "nights": nights}))
