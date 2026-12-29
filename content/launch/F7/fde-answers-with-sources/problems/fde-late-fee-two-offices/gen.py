import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
VALUES = {"campus": ["north", "city", "lake", "hill"], "course": ["law", "arts", "bsc", "हिंदी"], "level": ["phd", "pg", "ug", "diploma"]}
print(t)
for _ in range(t):
    k = n if kind == "big" else rng.randint(0, n)
    wide = 4 if kind == "big" else rng.randint(1, 3)
    pool = rng.sample([0, 100, 200, 500, 750], 1 if kind == "same" and rng.random() < 0.5 else rng.randint(1, 3))
    facts = ["campus", "course", "level"]
    if rng.random() < 0.4:
        facts = rng.sample(facts, rng.randint(1, 2))
    claims = []
    for i in range(k):
        size = rng.choice([0, 1, 1, 2, 3])
        only = {f: rng.choice(VALUES[f][:wide]) for f in rng.sample(facts, min(size, len(facts)))}
        office = "exam office" if kind == "clash" and rng.random() < 0.7 else rng.choice(["senate", "exam office", "exam office", "college", "college"])
        claims.append({"source": i + 1, "office": office, "only": only, "fee": rng.choice(pool)})
    if kind == "same" and claims:
        # one rule for everybody from a strong office, so that asking is needless
        claims[rng.randrange(k)].update({"office": "senate", "only": {}})
    rng.shuffle(claims)
    blank = {"known": 0.0, "big": 0.8}.get(kind, 0.5)
    student = {f: None if rng.random() < blank else rng.choice(VALUES[f][:wide] + ["evening" if f == "course" else "other"]) for f in VALUES}
    print(json.dumps({"claims": claims, "student": student}))
