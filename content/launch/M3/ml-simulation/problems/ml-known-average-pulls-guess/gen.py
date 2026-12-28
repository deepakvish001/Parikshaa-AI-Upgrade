import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def show(v):
    return ("%.3f" % v).rstrip("0").rstrip(".") if v != int(v) else "%d" % v


for _ in range(t):
    big = kind in ("full", "wide")
    r = n if big else rng.randint(2, n)
    k = 6 if big else rng.randint(1, 4)
    if kind == "small":
        m = [rng.randint(-3, 3) for _ in range(k)]
        x = [[rng.randint(-3, 4) for _ in range(k)] for _ in range(r)]
        y = [rng.randint(-9, 9) for _ in range(r)]
    else:
        m = [round(rng.uniform(-20, 20), 2) for _ in range(k)]
        x = [[round(m[j] + 1 + rng.gauss(0, 3), 2) for j in range(k)] for _ in range(r)]
        w = [rng.uniform(-4, 4) for _ in range(k)]
        y = [round(40 + sum(w[j] * (row[j] - m[j]) for j in range(k)) + rng.gauss(0, 4), 2) for row in x]
        if kind == "wide":
            for row in x:
                row[1] = round(row[0] * 0.9 + rng.gauss(0, 1), 2)
    if kind == "same" or (kind == "small" and rng.random() < 0.3):
        a = rng.randrange(k)
        v = rng.choice([0.1, 0.7, 12.3, m[a]])
        for row in x:
            row[a] = v
    if k > 1 and (kind == "twice" or (kind == "small" and rng.random() < 0.4)):
        a, b = rng.sample(range(k), 2)
        f, c = rng.choice([1, 1, -1, 2]), rng.choice([0, 0, 5])
        m[b] = round(f * m[a] + c, 2)
        for row in x:
            row[b] = round(f * row[a] + c, 2)
    if kind == "flat" and rng.random() < 0.6:
        y = [rng.choice([0.1, 7.3])] * r
    out.append("%d %d" % (r, k))
    out.append(" ".join(show(v) for v in m))
    for v, row in zip(y, x):
        out.append(" ".join(show(q) for q in [v] + row))
print("\n".join(out))
