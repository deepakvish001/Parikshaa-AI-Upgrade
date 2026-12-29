import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIELDS = {"rupees": [0, 500, 1999, 2000, 2001, 8000], "by": ["bus", "train", "air", "auto"], "team": ["medical", "water", "école"], "claims_this_week": [1, 2, 3, 4], "bill": [True, False, "B-17"]}
WHOLE = ["rupees", "claims_this_week"]


def condition():
    f = rng.choice(list(FIELDS))
    r = rng.random()
    if r < (0.35 if kind == "gaps" else 0.15):
        return [f, "missing"]
    if f in WHOLE and r < 0.75:
        return [f, rng.choice(["below", "at most", "above", "at least"]), rng.choice(FIELDS[f])]
    if r < 0.85:
        return [f, rng.choice(["is", "is not", "is not"]), rng.choice(FIELDS[f])]
    return [f, "in", rng.sample(FIELDS[f], rng.randint(0, 2))]


print(t)
for _ in range(t):
    rules = []
    for i in range(rng.randint(0, n)):
        r = {"name": "R%d" % (i + 1), "then": rng.choice(["refuse", "director", "manager", "pass", "pass"]), "all": [condition() for _ in range(rng.choice([0, 1, 1, 1, 2, 2, 3]))]}
        if rng.random() < (0.8 if kind == "unless" else 0.35):
            r["unless"] = [condition() for _ in range(rng.choice([0, 1, 2, 2, 3]))]
        rules.append(r)
    claims = []
    for _ in range(rng.randint(1, 6 if n < 20 else 60)):
        c = {}
        for f, values in FIELDS.items():
            r = rng.random()
            if r < (0.3 if kind == "gaps" else 0.1):
                continue
            c[f] = None if r < (0.5 if kind == "gaps" else 0.2) else rng.choice(values)
        claims.append(c)
    print(json.dumps({"rules": rules, "claims": claims}))
