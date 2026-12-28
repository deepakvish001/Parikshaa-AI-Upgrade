import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kmax, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for i in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = kmax if kind == "full" else rng.randint(1, kmax)
    back = i % 2 if kind == "full" else rng.randint(0, 1)
    if kind == "edge":
        k = max(1, min(kmax, m + rng.randint(-1, 1)))
    out.append("%d %d %d %d" % (m, k, back, rng.randint(0, 10 ** 9)))
print("\n".join(out))
