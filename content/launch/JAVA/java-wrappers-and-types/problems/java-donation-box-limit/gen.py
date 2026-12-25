import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
lo, hi = -2147483648, 2147483647
start = rng.choice([0, 100, hi - 50, lo + 50, hi, lo, -1000000000, 2000000000])
if kind == "small":
    start = rng.randint(-100, 100)
print(start, n)
for _ in range(n):
    if kind == "small":
        print(rng.randint(0, 5), rng.randint(-20, 20))
    elif kind == "edge":
        print(rng.randint(0, 2), rng.choice([hi, lo, hi - 50, lo + 50, 1, -1, 50, -50, 1073741824]))
    elif kind == "prod":
        print(rng.choice([2, 3, 1000, 65536, 100000]), rng.choice([1, -1]) * rng.randint(10000, 2000000000))
    else:
        print(rng.randint(0, 100000), rng.randint(-30000, 30000))
