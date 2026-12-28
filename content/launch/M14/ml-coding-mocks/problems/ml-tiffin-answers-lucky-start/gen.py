import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, k, limit, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "loop")
    a, b, c, m = (n, d, k, limit) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, k), rng.randint(1, limit))
    if kind == "same":
        c = max(2, c)
    top = 60 if full else 2 if kind == "tie" else 12
    mid = [[rng.uniform(-top, top) for _ in range(b)] for _ in range(max(1, c - 1))]
    out.append("%d %d %d %d" % (a, b, c, m))
    one = [rng.randint(-5, 5) for _ in range(b)]
    for _ in range(a):
        g = rng.choice(mid)
        if kind == "same":
            row = one if rng.random() < 0.8 else [v + 1 for v in one]
        elif kind == "tie":
            row = [rng.randint(-2, 2) for _ in range(b)]
        else:
            row = [max(-100, min(100, round(2 * rng.gauss(v, top / 4)) / 2)) for v in g]
        out.append(" ".join("%g" % v for v in row))
    if kind == "tie":
        w = [rng.choice([0, 1, 1, 2]) for _ in range(a)]
    elif kind == "heavy":
        w = [rng.choice([0, 0, 1, 2, 1000]) for _ in range(a)]
    else:
        w = [rng.randint(0, 40) for _ in range(a)]
    if sum(w) == 0:
        w[rng.randrange(a)] = 1
    out.append(" ".join(map(str, w)))
    out.append(" ".join("%.8f" % (rng.choice([0, 64, 128, 192, 255]) / 256 if kind == "tie" else rng.randrange(256) / 256) for _ in range(c)))
print("\n".join(out))
