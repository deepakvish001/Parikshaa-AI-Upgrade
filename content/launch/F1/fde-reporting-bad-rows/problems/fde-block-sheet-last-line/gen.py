import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = rng.randint(max(1, n // 2), n)
    row, lines = rng.randint(2, 6), []
    zero = lambda: {"schools": 0, "boys": 0, "girls": 0, "total": 0}
    cluster, block = zero(), zero()
    top = rng.choice([3, 60, 900])
    slip = {"mix": 0.15, "clean": 0.02, "blank": 0.08, "loose": 0.1}[kind]
    hole = {"mix": 0.08, "clean": 0.05, "blank": 0.35, "loose": 0.1}[kind]
    def typed(v):
        if rng.random() < hole:
            return None
        if rng.random() < slip:
            return rng.choice([v + 1, max(0, v - 9), v + 9, v * 10, 0, v + 100])
        return v
    def control(kind_of, right):
        return {"row": row, "kind": kind_of, "schools": typed(right["schools"]), "boys": typed(right["boys"]), "girls": typed(right["girls"]), "total": typed(right["total"])}
    for i in range(size - 1):
        row += rng.choice([1, 1, 1, 2])
        p = 0.12 if kind == "loose" else 0.3
        if rng.random() < p and (cluster["schools"] or rng.random() < 0.1):
            lines.append(control("cluster", cluster))
            cluster = zero()
            continue
        boys, girls = rng.randint(0, top), rng.randint(0, top)
        x = {"row": row, "kind": "school", "boys": boys if rng.random() >= hole else None, "girls": girls if rng.random() >= hole else None}
        b, g = x["boys"] or 0, x["girls"] or 0
        x["total"] = typed(b + g)
        lines.append(x)
        s = b + g if x["total"] is None else x["total"]
        for so_far in (cluster, block):
            for k, v in (("schools", 1), ("boys", b), ("girls", g), ("total", s)):
                so_far[k] += v
    row += 1
    lines.append(control("block", block))
    print(json.dumps(lines))
