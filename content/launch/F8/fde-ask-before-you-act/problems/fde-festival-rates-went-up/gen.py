import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GROUPS = ["oil", "oils", "dal", "sugar"]
print(t)
for _ in range(t):
    rule = {"group": "oil", "percent": rng.choice([2, 2, 5, 10, -5, -50, 0, 100]), "step": rng.choice([1, 25, 50, 100])}
    if kind == "half":
        rule = {"group": "oil", "percent": rng.choice([50, -50, 25]), "step": rng.choice([2, 10, 50])}
    skus = ["T%03d" % i for i in rng.sample(range(1, 200), rng.randint(0, n))]
    rows = []
    for s in skus:
        r = rng.random()
        price = rng.randint(1, 60) if r < (0.6 if kind == "half" else 0.2) else rng.randint(1, 400) * 50 if r < 0.8 else rng.randint(1, 300000)
        rows.append({"sku": s, "group": "oil" if rng.random() < 0.65 else rng.choice(GROUPS), "price": price})
    if kind == "same" and rows:
        for r in rows:
            r["price"] = rng.choice([1000, 5000])
    between = []
    for _ in range(rng.randint(0, 20 if n > 20 else 4)):
        r = rng.random()
        if rows and r < 0.45:
            x = rng.choice(rows)
            y = (2 * x["price"] * (100 + rule["percent"]) + 100 * rule["step"]) // (200 * rule["step"]) * rule["step"] or rule["step"]
            between.append(["set", x["sku"], x["group"], rng.choice([x["price"], x["price"] + 1, y])])
        elif rows and r < 0.7:
            between.append(["drop", rng.choice(rows)["sku"]])
        else:
            between.append(["set", "N%d" % rng.randint(1, 9), "oil", rng.randint(1, 100) * 50])
    print(json.dumps({"rows": rows, "rule": rule, "between": between}))
