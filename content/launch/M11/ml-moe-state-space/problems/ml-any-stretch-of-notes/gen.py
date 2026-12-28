import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]
big = kind.startswith("full")
out = [str(t)]


def row(m, i):
    how = rng.randint(0, 5)
    if kind.endswith("turn") or how == 0:
        # a signed place change: nothing is forgotten
        r = [0.0] * m
        r[(i + shift) % m] = rng.choice([1.0, -1.0])
        return r
    if how == 1:
        return [0.0] * m
    cut = [rng.random() for _ in range(m)]
    room = rng.choice([1.0, 0.99, 0.8, 0.5]) / sum(cut)
    return [int(100 * x * room) / 100 * rng.choice([1, -1]) for x in cut]


for _ in range(t):
    m = 3 if big else rng.randint(1, 3)
    K = 20 if big else rng.randint(1, 5)
    N = n if big else rng.randint(1, n)
    Q = q if big else rng.randint(1, q)
    out.append("%d %d %d %d" % (K, m, N, Q))
    for _ in range(K):
        shift = rng.randint(0, 2)
        for i in range(m):
            out.append(" ".join("%.2f" % x for x in row(m, i)))
        out.append(" ".join("%.2f" % (rng.randint(-500, 500) / 100) for _ in range(m)))
    out.append(" ".join(str(rng.randrange(K)) for _ in range(N)))
    for _ in range(Q):
        a, c = sorted((rng.randint(0, N), rng.randint(0, N)))
        if kind.endswith("long"):
            a, c = rng.randint(0, N // 20), N - rng.randint(0, N // 20)
        if kind == "short":
            c = min(N, a + rng.randint(0, 3))
        out.append("%d %d " % (a, c) + " ".join("%.1f" % (rng.randint(-1000, 1000) / 10) for _ in range(m)))
print("\n".join(out))
