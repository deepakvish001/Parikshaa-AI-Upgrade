import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, N, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def put(rows, cols, top, low=None):
    for _ in range(rows):
        out.append(" ".join("%.2f" % rng.uniform(-top if low is None else low, top) for _ in range(cols)))


for _ in range(t):
    full = kind.startswith("full")
    a, b, c = (n, d, N) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, N))
    if kind == "square":
        c = b
    out.append("%d %d %d" % (a, b, c))
    wide = kind.endswith("huge")
    put(a, b, 10 if wide else 2)
    put(b, b, 10 if wide else 3 / b ** 0.5)
    put(1, b, 2)
    put(c, b, 2 / b ** 0.5)
    put(c, b, 2 / b ** 0.5)
    if kind == "keep":
        for _ in range(b):
            out.append(" ".join(rng.choice(["0", "0", "0.01", "50"]) for _ in range(c)))
    else:
        put(b, c, 50 if wide else rng.choice([0.3, 2.0]), 0)
    put(1, b, 1)
print("\n".join(out))
