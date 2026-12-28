import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, most, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "fullequal")
    K = most if full else rng.randint(1, most)
    d = 6 if full else rng.randint(1, 4)
    V = 12 if full else rng.randint(2, 5)
    N = K // 20 if full else rng.randint(1, max(1, K if kind == "short" else K // 2))
    N = max(1, N)
    asked = max(1, N // 8) if full else rng.randint(1, max(1, N // 2))
    names = [rng.randint(0, 10 ** 9) for _ in range(asked)]
    value = {q: rng.choice([0.1, 0.7, 1.1, 5.3, -0.3]) for q in names}
    beta = rng.choice([0, 0.04, 0.5, 1, 2]) if kind != "equal" else rng.choice([0, 0.5, 2])
    out.append("%d %d %d %d %.2f %.2f" % (K, d, V, N, rng.choice([0.1, 0.2, 0.3]), beta))
    for _ in range(N):
        q = rng.choice(names)
        if kind in ("equal", "fullequal") and rng.random() < 0.97:
            r = value[q]
        elif kind == "binary":
            r = rng.choice([0, 1])
        else:
            r = rng.randint(-50, 50) / 10
        out.append("%d %.1f" % (q, r))
    owner = list(range(N)) + [min(rng.randrange(N), rng.randrange(N)) for _ in range(K - N)]
    rng.shuffle(owner)
    for i in owner:
        h = [rng.choice([-1, 0, 1]) if kind == "huge" else rng.randint(-10, 10) / 10 for _ in range(d)]
        out.append("%d %d %s" % (i, rng.randrange(V), " ".join("%g" % x for x in h)))
    reach = 400 if kind == "huge" else 1
    W = [[rng.uniform(-1, 1) * reach for _ in range(V)] for _ in range(d)]
    old = [[x + rng.uniform(-0.4, 0.4) for x in row] for row in W]
    ref = [[(rng.uniform(-1, 1) * reach if kind == "huge" else x + rng.uniform(-1, 1)) for x in row] for row in W]
    for M in (W, old, ref):
        out += [" ".join("%.2f" % x for x in row) for row in M]
print("\n".join(out))
