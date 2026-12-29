import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
VALUES = {"floor": [4, 9, 2], "lift": ["yes", "no"], "helpers": [1, 2, 3], "slot": ["Tue 10-12", "Wed 16-18"], "phone": ["ends 41", "ends 77"], "note": ["Zoë at home", "ring twice"], "van": ["V-1", "V-2"], "status": ["planned", "loaded"]}
print(t)
for _ in range(t):
    names = list(VALUES)
    fields = {k: rng.choice(VALUES[k]) for k in names if rng.random() < 0.8}
    used = rng.sample(names, rng.randint(0, min(4, n)))
    seen = {k: fields.get(k) for k in used}
    write = rng.sample(names, rng.randint(1, 3))
    change = {k: rng.choice(VALUES[k]) for k in write}
    free = [k for k in names if k not in used]
    if rng.random() < (0.5 if kind == "moved" else 0.2):
        for k in rng.sample(names, rng.randint(1, 2)):
            fields[k] = rng.choice(VALUES[k])
    if rng.random() < (0.5 if kind == "again" else 0.08):
        fields.update(change)
    edits = []
    if kind in ("race", "moved") or rng.random() < 0.4:
        for at in range(1, rng.randint(1, 5) + 1):
            pool = free if free and (kind == "race" and rng.random() < 0.85) else names
            k = rng.choice(pool)
            edits.append({"after": at, "set": {k: rng.choice(VALUES[k])}})
        if rng.random() < 0.3:
            edits.append({"after": rng.randint(1, 3), "set": dict(change)})
    print(json.dumps({"order": "R-" + str(rng.randint(10, 99)), "record": {"version": rng.randint(1, 1000), "fields": fields}, "seen": seen, "change": change, "edits": edits}))
