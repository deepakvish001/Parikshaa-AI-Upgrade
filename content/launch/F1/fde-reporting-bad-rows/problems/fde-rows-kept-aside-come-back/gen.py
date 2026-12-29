import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
CELLS = ("id", "class", "age")
print(t)
for _ in range(t):
    pool_ = [f"S{i}" for i in range(1, {"small": 5, "ids": 5, "wide": 90}[kind] + rng.randint(0, 3))]
    bad = {"small": 0.35, "ids": 0.3, "wide": 0.3}[kind]
    noid = {"small": 0.12, "ids": 0.45, "wide": 0.1}[kind]
    number, names, steps = 0, [], []
    for s in range(rng.randint(max(2, n // 2), n)):
        if s == 0 or rng.random() < 0.45:
            number += rng.choice([1, 1, 2])
            row, rows = 1, []
            some = rng.sample(pool_, rng.randint(1, len(pool_)))
            for x in some:
                row += rng.choice([1, 1, 2])
                cells = {"id": x, "class": str(rng.randint(1, 12)), "age": str(rng.randint(5, 18))}
                if rng.random() < noid:
                    cells["id"] = rng.choice([None, ""])
                if rng.random() < bad:
                    cells["class"] = rng.choice(["VI", None, "13", "0", ""])
                if rng.random() < bad:
                    cells["age"] = rng.choice([None, ""])
                if not cells["id"] or cells["class"] not in [str(k) for k in range(1, 13)] or not cells["age"]:
                    names.append(f"{number}-{row}")
                rows.append({"row": row, "cells": cells})
            steps.append({"file": number, "rows": rows})
        else:
            fixes = []
            for _ in range(rng.randint(1, max(2, min(60, len(names))))):
                name = rng.choice(names[-12:] if kind != "wide" else names) if names and rng.random() < 0.94 else f"{rng.randint(1, 9)}-{rng.randint(2, 9)}"
                good = {"id": rng.choice(pool_), "class": str(rng.randint(1, 12)), "age": str(rng.randint(5, 18))}
                picked = {c: good[c] for c in CELLS if rng.random() < (0.35 if c == "id" and kind != "ids" else 0.65)}
                if rng.random() < 0.1:
                    picked["class"] = "X"
                fixes.append({"hold": name, "cells": picked})
                if rng.random() < 0.12:
                    fixes.append(json.loads(json.dumps(fixes[-1])))
            steps.append({"fixes": fixes[:100]})
    print(json.dumps(steps))
