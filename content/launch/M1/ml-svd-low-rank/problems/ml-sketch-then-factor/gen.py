import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, l, p, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "fade")
    a, b = (m, n) if big else (rng.randint(1, m), rng.randint(1, n))
    w = min(l, a, b) if big else rng.randint(1, min(l, a, b))
    k = max(1, w // 2) if big else rng.randint(1, w)
    e = p if big else rng.randint(0, p)
    if kind == "whole":
        T = [[rng.randint(-20, 20) for _ in range(b)] for _ in range(a)]
    else:
        r = max(1, min(a, b, w + 3))
        if kind == "few":
            r = rng.randint(1, max(1, w - 1))
        if kind in ("steep", "fade"):
            # each layer about 3 to 5 times weaker than the one before it
            f = 5.0 if kind == "steep" else 3.0
            size = [150.0 / f ** i for i in range(r)]
            e = p
            k = w
        else:
            size = [20.0 * rng.uniform(0.3, 1) for _ in range(r)]
        if kind == "few":
            L = [[rng.randint(-5, 5) for _ in range(r)] for _ in range(a)]
            R = [[rng.randint(-5, 5) for _ in range(b)] for _ in range(r)]
        else:
            L = [[rng.uniform(-1, 1) * size[i] for i in range(r)] for _ in range(a)]
            R = [[rng.uniform(-1, 1) for _ in range(b)] for _ in range(r)]
        cols = list(zip(*R))
        T = [[round(sum(x * y for x, y in zip(row, c)) + (0 if kind != "full" else rng.gauss(0, 4)), 3) for c in cols] for row in L]
    G = [[round(rng.gauss(0, 1), 3) or 0.5 for _ in range(w)] for _ in range(b)]
    out.append("%d %d %d %d %d" % (a, b, w, e, k))
    out += [" ".join("%g" % (max(-999.0, min(999.0, v)) + 0.0) for v in row) for row in T]
    out += [" ".join("%g" % v for v in row) for row in G]
print("\n".join(out))
