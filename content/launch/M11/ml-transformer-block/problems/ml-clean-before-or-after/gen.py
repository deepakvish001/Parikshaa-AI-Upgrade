import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, d, h, times, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def table(rows, cols, lo, hi):
    for _ in range(rows):
        out.append(" ".join("%.2f" % rng.uniform(lo, hi) for _ in range(cols)))


for _ in range(t):
    if kind == "full":
        w, e, m, k = T, d, h, times
    else:
        w, e, m, k = rng.randint(1, T), rng.randint(1, d), rng.randint(1, h), rng.randint(1, times)
    eps = "0.1" if kind == "eps" else rng.choice(["0.00001", "0.01", "0.1"])
    out.append("%d %d %d %d %s" % (w, e, m, k, eps))
    if kind in ("loud", "full"):
        for _ in range(w):
            top = rng.choice([0.1, 1, 100])
            table(1, e, -top, top)
    else:
        table(w, e, -2, 2)
    if kind == "full":
        table(w, w, 0, 2 / w)
        table(e, m, -0.2, 0.2)
        table(m, e, -0.2, 0.2)
    else:
        table(w, w, 0, 1)
        table(e, m, -1, 1)
        table(m, e, -1, 1)
    table(2, e, 0.5, 1.5)
    table(2, e, -0.5, 0.5)
print("\n".join(out))
