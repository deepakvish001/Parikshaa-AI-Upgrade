import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "broad")
    m = n if big else rng.randint(1, n)
    k = d if big else rng.randint(1, d)
    if kind == "tall":
        m = max(m, k + 2)
    top = 30 if big else rng.choice([1, 2, 5])
    cols = []
    for j in range(k):
        r = rng.random()
        if kind == "free" or not cols or r < 0.5:
            cols.append([rng.randint(-top, top) for _ in range(m)])
        elif r < 0.65:
            cols.append(list(rng.choice(cols)))
        elif r < 0.78:
            c, f = rng.choice(cols), rng.choice([-1, 2, 3, -2])
            cols.append([f * v for v in c])
        elif r < 0.95:
            a, b, f = rng.choice(cols), rng.choice(cols), rng.choice([1, 1, -1, 2])
            cols.append([u + f * v for u, v in zip(a, b)])
        else:
            cols.append([0] * m)
        if max(map(abs, cols[-1])) > (900 if big else 40):
            cols[-1] = [rng.randint(-top, top) for _ in range(m)]
    rng.shuffle(cols)
    if kind == "zero" and rng.random() < 0.3:
        cols = [[0] * m for _ in range(k)]
    true = [rng.randint(-6, 6) for _ in range(k)]
    out.append("%d %d" % (m, k))
    for i in range(m):
        row = [c[i] for c in cols]
        y = sum(a * b for a, b in zip(true, row)) + rng.randint(-20, 20)
        out.append(" ".join(map(str, row + [max(-10000, min(10000, y))])))
print("\n".join(out))
