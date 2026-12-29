import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
CALLERS = ["asha-cement", "bokna-power", "billing-job", "yard-screen", "kaveri-depot", "सेतु-steel", "zed-ores"]
print(t)
for _ in range(t):
    today = date(2026, 12, 1) + timedelta(days=rng.randint(0, 500))
    olds = rng.sample(["v1", "v2", "v3", "v3-beta", "v10"], rng.randint(1, 3))
    near = [-40, -1, 0, 0, 1, 20, 90] if kind != "over" else [-60, -1, -1, 0]
    same = rng.choice(near)
    sunsets = {v: (today + timedelta(days=same if rng.random() < 0.4 else rng.choice(near))).isoformat() for v in olds}
    log = []
    for _ in range(rng.randint(0, 7)):
        caller, version = rng.choice(CALLERS), rng.choice(olds + ["v11"])
        if any(x["caller"] == caller and x["version"] == version for x in log):
            continue
        step = rng.choice({"mix": [1, 3, 7, 10, 30], "month": [28, 30, 31], "over": [1, 4, 7, 30], "once": [0, 0, 1, 15]}[kind])
        limit = 60 if step == 0 else max(7, 2 * step)
        last = rng.choice([0, limit - 1, limit, limit + 1, limit + 20, 7, 8, 22, 29, 30])
        days = [last + step * i for i in range(1 if step == 0 else rng.randint(2, 6))]
        for back in days:
            size = rng.choice([1, 5, 40, 40, 100000])
            for _ in range(rng.choice([1, 1, 2]) if kind != "once" else rng.choice([1, 2, 3])):
                log.append({"day": (today - timedelta(days=back)).isoformat(), "caller": caller, "version": version, "calls": size})
    rng.shuffle(log)
    print(json.dumps({"today": today.isoformat(), "sunsets": sunsets, "log": log[:n]}))
