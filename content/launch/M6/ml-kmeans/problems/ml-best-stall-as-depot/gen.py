import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "far") else rng.randint(1, n)
    q = min(m, k) if kind in ("full", "far") else rng.randint(1, min(m, k))
    if kind == "one":
        q = 1
    top = {"tiny": 3, "small": 12}.get(kind, 1000000)
    if kind in ("far", "town"):
        mids = [(rng.randint(0, 900000), rng.randint(0, 900000)) for _ in range(max(2, q))]
        pts = []
        for _ in range(m):
            a, b = rng.choice(mids)
            pts.append((a + rng.randint(0, 40000), b + rng.randint(0, 40000)))
    else:
        pts = [(rng.randint(0, top), rng.randint(0, top)) for _ in range(m)]
    out.append("%d %d" % (m, q))
    out += ["%d %d" % p for p in pts]
    out.append(" ".join(map(str, rng.sample(range(m), q))))
print("\n".join(out))
