import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    k0 = rng.choice(["small", "line", "same", "clump", "wide"]) if kind == "mix" else kind
    full = kind in ("full", "cross", "border")
    m = n if full else rng.randint(1, n)
    d = {"line": 1, "border": 2, "full": 16, "cross": 8}.get(k0, rng.randint(1, 4))
    R = rng.randint(8, 12) if full else rng.randint(1, 5)
    L = 40 if full else rng.randint(1, 8)
    a = rng.choice([12, 15, 20]) if full else rng.choice([10, 12, 15, 20, 20, 25, 30])
    top = {"small": 3, "line": 12, "same": 1, "wide": 1000, "border": 15, "full": 1000}.get(k0, 1000)
    homes = [[rng.randint(-900, 900) for _ in range(d)] for _ in range(6)]
    def point():
        if k0 in ("clump", "cross"):
            return [v + rng.randint(-60, 60) for v in rng.choice(homes)]
        return [rng.randint(-top, top) for _ in range(d)]
    pts = [point() for _ in range(m)]
    q = 40 if full else rng.randint(1, 5)
    k = rng.randint(1, min(L, m, 10))
    out.append("%d %d %d %d %d %d %d" % (m, d, R, L, a, q, k))
    out += [" ".join(map(str, p)) for p in pts]
    order = list(range(m))
    rng.shuffle(order)
    out.append(" ".join(map(str, order)))
    out += [" ".join(map(str, point())) for _ in range(q)]
print("\n".join(out))
