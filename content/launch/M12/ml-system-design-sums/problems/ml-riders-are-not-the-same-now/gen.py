import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, f, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def value(shift, wide, few, holes):
    if rng.random() < holes:
        return "nan"
    if few:
        return str(min(few, max(0, int(rng.gauss(few / 2 + shift, 1 + wide)))))
    return "%.3f" % rng.gauss(10 + shift * 3, 2 + wide)


for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    c = n if kind == "full" else rng.randint(1, n)
    g = f if kind == "full" else rng.randint(1, f)
    b = rng.randint(2, 20) if kind != "coarse" else rng.randint(2, 4)
    if a < b and rng.random() < 0.5:
        b = max(2, a)
    cols = []
    for _ in range(g):
        few = rng.choice([1, 3, 8]) if kind in ("few", "coarse") or rng.random() < 0.3 else 0
        gone = rng.choice([0, 0.5, 1]) if kind == "holes" else rng.choice([0, 0, 0.1])
        cols.append((few, rng.choice([0, 0, 0.5, 2]), rng.choice([0, 0, 1]), gone, rng.choice([0, 0.3, 1]) if kind == "holes" else gone))
    out.append("%d %d %d %d" % (a, c, g, b))
    for _ in range(a):
        out.append(" ".join(value(0, 0, k[0], k[3]) for k in cols))
    for _ in range(c):
        out.append(" ".join(value(k[1], k[2], k[0], k[4]) for k in cols))
print("\n".join(out))
