import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(n):
    p = 0 if kind == "free" else rng.randint(-1000, -1) if kind == "coupon" else rng.choice([-2, -1, 0, 1, 2]) if kind == "zero" else rng.randint(-1000, 1000)
    print("i%d" % i, p)
left = 20000
for t in range(q):
    k = rng.randint(0, 4) if n < 20 else min(left, 20000 // q)
    left -= k
    items = ["i%d" % rng.randrange(n) for _ in range(k)]
    if items and kind != "known" and rng.randint(1, 4 if kind != "unknown" else 1) == 1:
        items[-1 if kind == "last" else rng.randrange(k)] = "x%d" % rng.randrange(5)
    print(k, *items)
