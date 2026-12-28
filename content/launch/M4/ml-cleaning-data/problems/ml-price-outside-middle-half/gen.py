import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "tall")
    m = n if full else rng.randint(1, n)
    w = c if full else rng.randint(1, c)
    if kind == "square":
        w = m = rng.randint(2, min(n, c))
    k = rng.choice([1.5, 3, 0.75]) if full else rng.randint(0, 12) / 4
    cols = []
    for j in range(w):
        base = rng.choice([20, 60, 600, 9000]) if kind != "touch" else 10
        col = [max(1, base + rng.randint(-max(2, base // 20), max(2, base // 20))) for _ in range(m)]
        if kind == "same" and rng.random() < 0.6:
            col = [base] * m
        if kind == "touch":
            col = [rng.choice([10, 10, 12, 12, 14, 16, 8, 6, 20]) for _ in range(m)]
        for i in range(m):
            if kind != "touch" and rng.random() < (0.02 if full else 0.12):
                col[i] = min(100000, max(1, rng.choice([base * 4, base // 5, base + base // 4])))
        cols.append(col)
    out.append("%d %d %s" % (m, w, "%.2f" % k))
    out += [" ".join(str(cols[j][i]) for j in range(w)) for i in range(m)]
print("\n".join(out))
