import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, kind = A[1], A[2], A[3]
topics = ["pest", "disease", "water", "manure", "weather", "price", "seed"]
def dress(s):
    r = rng.random()
    return s if r < 0.6 else s.upper() if r < 0.7 else s.capitalize() if r < 0.85 else " " + s + " "
def sheet(truth, order, off):
    rows = []
    for q in order:
        if kind != "halves" and rng.random() < 0.12:
            continue
        label = truth[q]
        if rng.random() < off:
            label = rng.choice(few)
        if rng.random() < (0.5 if kind == "again" else 0.1):
            rows.append({"q": q, "label": dress(rng.choice(few))})
        rows.append({"q": q, "label": dress(label)})
        if rng.random() < (0.5 if kind == "again" else 0.1):
            rows.append({"q": q, "label": rng.choice([None, "", "  "])})
    if kind == "again":
        k = len(rows) // 2
        rows = rows[k:] + rows[:k]
    return rows
print(t)
for c in range(t):
    m = n if kind == "full" else rng.choice([8, 8, 16, 40, 24]) if kind == "halves" else rng.randint(0, n)
    few = topics[:rng.randint(2, 3)] if rng.random() < 0.6 else topics
    qs = [("Q" if i % 5 else "q") + str(i + 1) for i in range(m)]
    truth = {q: rng.choice(few) for q in qs}
    off = rng.choice([0, 0.2, 0.5, 1])
    other = qs[:]
    rng.shuffle(other)
    print(json.dumps({"first": sheet(truth, qs, 0.1), "second": sheet(truth, other, off)}).replace("  ", " \\u0020"))
