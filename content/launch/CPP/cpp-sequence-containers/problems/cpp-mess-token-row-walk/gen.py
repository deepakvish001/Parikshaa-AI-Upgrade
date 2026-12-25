import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
lo, hi = {"neg": (-1000, -1), "pos": (1, 1000), "small": (-3, 3), "same": (-5, -5), "max": (1000, 1000)}.get(kind, (-1000, 1000))
print(n, q)
print(*[rng.randint(lo, hi) for _ in range(n)])
for _ in range(q):
    if kind == "max":
        print(1, n)
        continue
    l = rng.randint(1, n + 1)
    r = l - 1 if (kind == "empty" or l == n + 1) else rng.randint(l - 1, n)
    print(l, r)
