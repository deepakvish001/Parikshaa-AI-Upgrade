import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = n if kind == "full" else rng.randint(1, n)
    if kind in ("wide", "full"):
        lo = rng.randint(-1000000, 0)
        hi = rng.randint(1, 1000000)
    elif kind == "two":
        lo = rng.randint(-5, 5)
        hi = lo + 2
    else:
        lo = rng.randint(-3, 5)
        hi = lo + rng.randint(1, 40)
    out.append("%d %d %d %d" % (rng.randint(0, 20 if kind == "mix" else 10 ** 9), k, lo, hi))
print("\n".join(out))
