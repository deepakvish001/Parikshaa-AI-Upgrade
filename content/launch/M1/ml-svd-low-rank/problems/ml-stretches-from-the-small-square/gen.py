import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "thin")
    p = m if fixed else rng.randint(1, m)
    q = n if fixed else rng.randint(1, n)
    top = 1000 if kind == "full" else rng.choice([2, 5, 9, 200])
    if kind in ("thin", "poor"):
        r = rng.randint(1, max(1, min(p, q) - 1))
        L = [[rng.randint(-3, 3) for _ in range(r)] for _ in range(p)]
        R = [[rng.randint(-9, 9) for _ in range(q)] for _ in range(r)]
        rows = [[sum(a * R[h][j] for h, a in enumerate(u)) for j in range(q)] for u in L]
    elif kind == "same":
        v = rng.randint(1, top)
        rows = [[v if rng.random() < 0.9 else 0 for _ in range(q)] for _ in range(p)]
    elif kind == "real":
        rows = [[round(rng.uniform(-top, top), 2) for _ in range(q)] for _ in range(p)]
    else:
        rows = [[rng.randint(-top, top) for _ in range(q)] for _ in range(p)]
    out.append("%d %d" % (p, q))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
