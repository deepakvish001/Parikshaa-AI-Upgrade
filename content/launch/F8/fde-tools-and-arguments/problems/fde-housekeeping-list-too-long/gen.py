import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
words = ["towels", "window", "late", "guest", "asked", "again", "minibar", "carpet", "wet", "call", "before", "after", "lunch", "key", "Zoë", "चादर", "two", "pillows", "leak"]
def text(length):
    s = " ".join(rng.choice(words) for _ in range(length // 3 + 1))[:length].strip()
    return s + "x" * (length - len(s))
def size(v):
    return len(json.dumps(v, ensure_ascii=False))
def cut(row):
    return {k: v[:39] + "…" if isinstance(v, str) and len(v) > 40 else v for k, v in row.items()}
for _ in range(t):
    rows = []
    for i in range(rng.randint(0, n) if kind != "full" else n):
        row = {"id": "R%d" % (100 + i), "floor": rng.randint(1, 9), "status": rng.choice(["dirty", "check", "linen"])}
        if rng.random() < 0.7:
            row["note"] = text(rng.choice([5, 12, 39, 40, 41, 42, 80]))
        if rng.random() < 0.2:
            row["maid"] = rng.choice([None, "Asha", "Zoë"])
        if kind == "wide" and rng.random() < 0.5:
            for x in ("wish", "lost", "repair", "minibar"):
                row[x] = text(rng.choice([30, 40, 41, 90]))
        rows.append(row)
    start = rng.choice([0, 0, rng.randint(0, len(rows)), max(0, len(rows) - rng.randint(0, 3))])
    limit = rng.choice([120, 150, 200, 260, 400, 900]) if kind != "full" else rng.randint(1000, 8000)
    if rows[start:] and rng.random() < 0.6:
        k = rng.randint(1, min(len(rows) - start, 25))
        end = start + k
        whole = {"rows": [cut(r) for r in rows[start:end]], "total": len(rows), "next": end if end < len(rows) else None}
        limit = min(8000, max(120, size(whole) + rng.choice([0, 0, -1, 1])))
    print(json.dumps({"rows": rows, "start": start, "limit": limit}, ensure_ascii=False))
