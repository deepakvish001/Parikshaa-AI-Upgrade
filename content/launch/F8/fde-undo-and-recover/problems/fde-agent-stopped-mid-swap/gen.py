import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["hold", "van", "helper", "lift", "pay", "slip", "text", "load", "bill", "tag", "photo", "close"]
print(t)
for _ in range(t):
    k = rng.randint(1, n)
    names = rng.sample(NAMES, k)
    share = {"mix": 0.25, "stops": 0.25, "final": 0.5, "free": 0.0}[kind]
    plan = [{"step": s, "undo": rng.random() >= share} for s in names]
    lines, up = [], []
    upto = k if rng.random() < (0.45 if kind == "free" else 0.15) else rng.randint(0, k)
    for s in names[:upto]:
        lines += [[s, "start"], [s, "done"]]
        up.append(s)
    locked = any(not p["undo"] for p in plan if p["step"] in up)
    x = rng.random()
    if upto < k and x < 0.6:
        s = names[upto]
        lines.append([s, "start"])
        if rng.random() < 0.5:
            up.append(s)
    elif up and upto < k and not locked and x < 0.9:
        for _ in range(rng.randint(0, len(up) - 1)):
            s = up.pop()
            lines += [[s, "undo"], [s, "undone"]]
        if rng.random() < 0.7:
            s = up[-1]
            lines.append([s, "undo"])
            if rng.random() < 0.5:
                up.pop()
    some = rng.sample(range(1, k + 4), min(k + 3, rng.randint(1, 5))) if kind == "stops" or rng.random() < 0.5 else []
    print(json.dumps({"plan": plan, "journal": lines, "standing": sorted(up), "stops": [[i, rng.choice(["before", "after"])] for i in sorted(some)]}))
