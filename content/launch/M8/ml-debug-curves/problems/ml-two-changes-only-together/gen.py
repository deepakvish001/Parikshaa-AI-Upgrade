import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for k in range(t):
    m = n if kind in ("full", "worst", "each") else rng.randint(2, n)
    a, b = sorted(rng.sample(range(1, m + 1), 2))
    if kind == "near":
        a = rng.randint(1, m - 1)
        b = a + 1
    if kind == "split" and m > 3:
        a, b = rng.randint(1, m // 2), rng.randint(m // 2 + 1, m)
    if kind == "size":
        m = 2 + k % (n - 1)
        a, b = sorted(rng.sample(range(1, m + 1), 2))
    if kind == "each":
        pairs = [(i, j) for i in range(1, m + 1) for j in range(i + 1, m + 1)]
        a, b = pairs[k % len(pairs)]
    if kind == "worst":
        a, b = m // 4 + 1 + rng.randint(0, m // 5), m - rng.randint(0, 3)
    out.append("%d %d %d" % (m, a, b))
print("\n".join(out))
