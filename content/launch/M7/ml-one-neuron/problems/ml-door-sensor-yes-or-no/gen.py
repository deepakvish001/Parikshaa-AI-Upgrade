import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "tie")
    m, k = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    top = 1000 if kind in ("full", "real") else rng.randint(1, 3)
    w = [rng.randint(-top, top) for _ in range(k)]
    X = [[rng.randint(-top, top) for _ in range(k)] for _ in range(m)]
    if kind == "onoff":
        X = [[rng.randint(0, 1) for _ in range(k)] for _ in range(m)]
    z = sum(p * q for p, q in zip(rng.choice(X), w))
    b = max(-1000000, min(1000000, -z))
    if kind == "nobias":
        b = 0
    if kind in ("real", "small"):
        b += rng.randint(-2, 2) if abs(b) < 999990 else 0
    out += ["%d %d %d" % (m, k, b), " ".join(map(str, w))]
    out += [" ".join(map(str, row)) for row in X]
print("\n".join(out))
