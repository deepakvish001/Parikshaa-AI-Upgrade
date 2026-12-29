import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["design", "metal", "net wt", "gross wt", "size", "stones", "making", "ready on", "sold", "finish"]
EXTRA = ["tray", "karigar", "polish", "photo", "नग"]
TYPES = ["whole", "decimal", "text", "date", "yesno"]
print(t)
for _ in range(t):
    cols = [{"name": x, "type": rng.choice(TYPES + ["decimal"]), "must": rng.random() < 0.6} for x in rng.sample(NAMES, rng.randint(1, 6 if n < 10 else 10))]
    percent = rng.choice([0, 5, 10, 20, 25, 50, 100])
    count = rng.randint(0, n)
    drop = {c["name"] for c in cols if kind == "together" and rng.random() < 0.3}
    turn = {c["name"]: rng.choice(TYPES) for c in cols if kind == "together" and rng.random() < 0.3}
    calm = 0.04 if kind == "calm" else 0.15
    sheets = []
    for i in range(count):
        rows = rng.choice([0, 1, 20, 40, 100, 200, rng.randint(1, 3000)]) if kind != "limit" else rng.choice([20, 40, 100, 200])
        usual = rng.choice([0, rows, 2 * rows, 2 * rows + 1, rng.randint(0, 3000)]) if rng.random() < (0.9 if kind == "limit" else 0.4) else rows
        have, odd = [], {}
        for c in cols:
            if rng.random() < (0.7 if c["name"] in drop else calm):
                continue
            ty = c["type"]
            if c["name"] in turn and rng.random() < 0.7:
                ty = turn[c["name"]]
            elif rng.random() < calm:
                ty = rng.choice(TYPES)
            elif ty == "decimal" and rng.random() < 0.3:
                ty = "whole"
            have.append({"name": c["name"], "type": ty})
            if rows and rng.random() < (0.7 if kind == "limit" else 0.3):
                edge = percent * rows // 100
                k = rng.choice([edge, edge + 1, edge - 1, 1, rng.randint(1, rows)])
                odd[c["name"]] = max(1, min(rows, k))
        for x in EXTRA:
            if rng.random() < 0.12:
                have.append({"name": x, "type": rng.choice(TYPES)})
                if rows and rng.random() < 0.2:
                    odd[x] = rng.randint(1, rows)
        rng.shuffle(have)
        sheets.append({"workshop": "W%02d" % (i + 1), "columns": have, "rows": rows, "usual": usual, "odd": odd})
    rng.shuffle(sheets)
    together = rng.randint(2, 4) if n < 10 else rng.randint(2, 15)
    print(json.dumps({"contract": {"columns": cols, "percent": percent, "together": together}, "sheets": sheets}))
