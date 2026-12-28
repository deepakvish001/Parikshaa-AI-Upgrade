import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, days, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = days if kind in ("full", "swing") else rng.randint(1, days)
    b = n if kind in ("full", "swing") else rng.randint(1, n)
    cap = rng.randint(1, 10) if kind == "tiny" else rng.randint(20, 1000)
    step = {"tiny": 6, "hard": 1000}.get(kind, max(2, cap // 3))
    out.append("%d %d %d" % (a, b, cap))
    out.append(" ".join("%g" % (rng.randint(0, 2 * cap) / 2) for _ in range(b)))
    for day in range(a):
        lo, hi = -2 * step, 2 * step
        if kind == "swing":
            lo, hi = (0, hi) if day // 5 % 2 == 0 else (lo, 0)
        out.append(" ".join("%g" % (rng.randint(lo, hi) / 2) for _ in range(b)))
print("\n".join(out))
