import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    w = d if kind == "full" else rng.randint(1, d)
    if kind == "square":
        m = w = rng.randint(2, min(n, d))
    big = 100 if kind in ("full", "square") else rng.choice([1, 2, 5])
    q = [rng.randint(-big, big) for _ in range(w)]
    if kind == "zero" and rng.random() < 0.3:
        q = [0] * w
    rows = []
    for i in range(m):
        row = [rng.randint(-big, big) for _ in range(w)]
        if kind == "zero" and rng.random() < 0.4:
            row = [0] * w
        if kind == "same" and rows and rng.random() < 0.6:
            f = rng.choice([1, 2, 3])
            row = [v * f for v in rng.choice(rows)]
            if max(map(abs, row)) > 100:
                row = list(rows[0])
        rows.append(row)
    k = rng.randint(1, min(m, 100))
    out += ["%d %d %d" % (m, w, k), " ".join(map(str, q))] + [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
