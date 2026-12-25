import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, k, kind = A[1], A[2], A[3], A[4]
print(m, q)
for i in range(m):
    s = 1000 if kind in ("rich", "cards") else 0 if kind == "bare" else rng.randint(0, 4)
    print("x%d" % i, s)
for _ in range(q):
    d = 1 if kind == "cards" else 0 if kind == "rich" else int(rng.randint(1, 3) == 1)
    size = k if kind in ("cards", "rich", "full") else rng.randint(0, k)
    print(d, size, *["x%d" % rng.randrange(m) for _ in range(size)])
