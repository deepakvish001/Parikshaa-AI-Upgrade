import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, B, T, d, h, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def num(top):
    return "%.2f" % rng.uniform(-top, top)


for _ in range(t):
    b, w, e, m = (B, T, d, h) if kind == "full" else (rng.randint(1, B), rng.randint(1, T), rng.randint(1, d), rng.randint(1, h))
    top = 100 if kind == "big" else 2
    out.append("%d %d %d %d" % (b, w, e, m))
    for _ in range(b * w):
        out.append(" ".join(num(top) for _ in range(e)))
    for _ in range(e):
        out.append(" ".join(num(top) for _ in range(m)))
    out.append(" ".join(("%.2f" % rng.uniform(-9, -1)) if kind == "sleepy" and rng.random() < 0.7 else num(top) for _ in range(m)))
    for _ in range(m):
        out.append(" ".join(num(top) for _ in range(e)))
    out.append(" ".join(num(top) for _ in range(e)))
print("\n".join(out))
