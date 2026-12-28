import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def table(rows, cols, top):
    for _ in range(rows):
        out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(cols)))


for _ in range(t):
    r = n if kind == "full" else rng.randint(1, n)
    d = 16 if kind == "full" else rng.randint(1, 6)
    m = 16 if kind == "full" else rng.randint(1, 6)
    out.append("%d %d %d" % (r, d, m))
    if kind == "loud":
        table(1, d, 400)
        table(r, d, 400)
    elif kind == "near":
        # large scores that lie close together
        base = [rng.choice([-1, 1]) * rng.randint(20, 300) for _ in range(d)]
        out.append(" ".join("%.2f" % x for x in base))
        for _ in range(r):
            row = [x / 2 for x in base]
            row[rng.randrange(d)] += rng.choice([0, 0.01, -0.01])
            out.append(" ".join("%.2f" % x for x in row))
    elif kind == "ties":
        out.append(" ".join(str(rng.randint(-1, 1)) for _ in range(d)))
        for _ in range(r):
            out.append(" ".join(str(rng.randint(-1, 1)) for _ in range(d)))
    else:
        table(1, d, 1.5)
        table(r, d, 1.5)
    table(r, m, 100)
print("\n".join(out))
