import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
price = rng.randint(1, 20)
off = rng.randint(0, 60)
n = rng.randint(1, 4)
need_ = rng.randint(1, 12)
pct = rng.randint(0, 50)
hi = 20
if kind == "wide":
    price, off, n, need_, pct, hi = rng.randint(1, 1000), rng.randint(0, 100000), rng.randint(1, 10), rng.randint(1, 100), rng.randint(0, 90), 100
elif kind == "max":
    price, off, n, need_, pct, hi = 1000, 100000, 10, 100, 90, 100
elif kind == "zero":
    off, pct = 0, 0
elif kind == "tie":
    price, n, pct = 10, 4, 20
    off, need_ = rng.choice([10, 20, 40]), rng.choice([5, 10])
elif kind == "huge":
    off = 100000
elif kind == "edge":
    need_, n = 5, 4
    off, pct, hi = rng.randint(0, 5), 40, 7
print(price, off, n, need_, pct)
print(q)
for _ in range(q):
    print(100 if kind == "max" and rng.random() < 0.5 else rng.randint(1, hi))
