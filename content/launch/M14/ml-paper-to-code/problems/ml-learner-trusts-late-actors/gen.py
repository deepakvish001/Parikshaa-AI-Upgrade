import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind, T, B, K = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for case in range(t):
    k = kind if kind != "mix" else rng.choice(["near", "same", "far", "ends", "huge", "caps"])
    full = kind in ("long", "wide")
    n = T if full else rng.randint(1, T)
    b = B if full else rng.randint(1, B)
    a = K if full else rng.randint(2, K)
    gamma = rng.choice(["0.99", "0.9", "1", "0.5"]) if k != "caps" else rng.choice(["0", "0.95", "1"])
    high = rng.choice([1.0, 1.0, 2.0, 1.5, 0.6])
    low = high if rng.random() < 0.4 else round(rng.uniform(0, high), 2)
    if k == "caps":
        high, low = rng.choice([(1.0, 0.0), (5.0, 5.0), (0.1, 0.1), (5.0, 0.5)])
    if k == "same":
        high = low = 1.0
    out.append("%d %d %d %s %s %s" % (n, b, a, gamma, high, low))
    spread = {"huge": 900.0, "far": 4.0}.get(k, 1.0)
    pi = [[rng.uniform(-spread, spread) for _ in range(b * a)] for _ in range(n)]
    if k == "same":
        shift = [rng.uniform(-2, 2) for _ in range(b)]
        mu = [[row[i] for i in range(b * a)] for row in pi]
    elif k == "far":
        mu = [[rng.uniform(-spread, spread) for _ in range(b * a)] for _ in range(n)]
    else:
        mu = [[v + rng.uniform(-0.8, 0.8) for v in row] for row in pi]
    show = lambda table, f: out.extend(" ".join(f % v for v in row) for row in table)
    show(pi, "%.3f")
    show(mu, "%.3f")
    show([[max(range(a), key=lambda j: row[i * a + j] + rng.gauss(0, 1)) if rng.random() < 0.8 else rng.randrange(a) for i in range(b)] for row in mu], "%d")
    show([[rng.choice([0, 0, 1, -1, rng.uniform(-3, 3)]) for _ in range(b)] for _ in range(n)], "%.2f")
    chance = {"ends": 0.5, "long": 0.02, "same": 0.1}.get(k, 0.2)
    show([[1 if rng.random() < chance else 0 for _ in range(b)] for _ in range(n)], "%d")
    show([[rng.uniform(-5, 5) for _ in range(b)] for _ in range(n + 1)], "%.2f")
print("\n".join(out))
