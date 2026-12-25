import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, n, kind = A[1], A[2], A[3]
hi = {"big": 100000, "rich": 100000}.get(kind, 6)
print(m, n)
for i in range(m):
    print("m%d" % i, 0 if kind == "empty" else hi if kind in ("big", "rich") else rng.randint(0, 9))
for _ in range(n):
    med = 0 if kind == "one" else rng.randrange(m)
    q = 100000 if kind == "big" else 1 if kind in ("rich", "empty") else rng.randint(1, 6)
    print("m%d" % med, q)
