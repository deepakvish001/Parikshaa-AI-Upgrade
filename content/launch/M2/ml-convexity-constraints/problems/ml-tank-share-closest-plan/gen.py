import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (m, d) if kind in ("full", "deep") else (rng.randint(1, m), rng.randint(1, d))
    budget, rows = [], []
    for _ in range(a):
        top = rng.choice([1, 5, 50, 1000]) if kind != "full" else 1000
        row = [round(rng.uniform(-top, top), 2) for _ in range(b)]
        if kind == "same":
            row = [float(rng.randint(-2, 2)) for _ in range(b)]
        if kind == "below":
            row = [round(-abs(x) - 1, 2) if top < 1000 else -abs(x) for x in row]
        w = rng.choice([0, 0.01, 1, 3, top, top * b / 2])
        if kind == "zero":
            w = rng.choice([0, 0, 0.01])
        if kind == "deep":
            row = [round(500 + rng.uniform(-3, 3), 2) for _ in range(b)]
            w = 60000
        budget.append(min(100000, round(w, 2)))
        rows.append(row)
    out += ["%d %d" % (a, b), " ".join("%.2f" % x for x in budget)]
    out += [" ".join("%.2f" % x for x in r) for r in rows]
print("\n".join(out))
