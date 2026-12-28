import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, p, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def cut(v, top):
    return max(-top, min(top, round(v, 2)))


for _ in range(t):
    big = kind in ("full", "loud")
    rows = n if big else rng.randint(1, n)
    cols = p if big else rng.randint(1, p)
    pens = m if big else rng.randint(1, m)
    if kind == "wide":
        rows = rng.randint(1, 3)
        cols = rng.randint(rows, p)
    w = [rng.gauss(0, 2) for _ in range(cols)]
    out.append("%d %d %d" % (rows, cols, pens))
    for i in range(rows):
        size = 1.5
        if kind in ("loud", "pull"):
            size = 4.5 if rng.random() < 0.05 + 0.2 * (kind == "pull") else 0.3
        x = [cut(rng.gauss(0, size), 5) for _ in range(cols)]
        if kind == "twin" and cols > 1:
            x[-1] = x[0]
        if kind == "twin" and rng.random() < 0.3:
            x = [0.0] * cols
        y = cut(sum(a * b for a, b in zip(w, x)) + rng.gauss(0, 2), 20)
        out.append(" ".join("%.2f" % v for v in x + [y]))
    out.append(" ".join("%.2f" % max(0.1, 10 ** rng.uniform(-1, 3)) for _ in range(pens)))
print("\n".join(out))
