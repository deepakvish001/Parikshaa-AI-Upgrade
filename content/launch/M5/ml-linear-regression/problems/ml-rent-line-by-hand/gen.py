import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    lo, hi = {"few": (20, 22), "same": (60, 60), "far": (490, 500)}.get(kind, (5, 500))
    if kind == "same":
        lo = hi = rng.randint(5, 500)
    size = [rng.randint(lo, hi) for _ in range(m)]
    if kind in ("line", "full"):
        g, b = rng.uniform(-1.5, 1.8), rng.randint(100, 900)
        rent = [min(1000, max(1, round(b + g * (x - 5) + rng.gauss(0, 20)))) for x in size]
    else:
        rent = [rng.randint(1, 1000) for _ in range(m)]
    out += [str(m), " ".join(map(str, size)), " ".join(map(str, rent))]
print("\n".join(out))
