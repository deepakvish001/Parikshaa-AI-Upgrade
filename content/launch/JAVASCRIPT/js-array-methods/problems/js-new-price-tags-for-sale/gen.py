import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, hi, kind = A
if kind == "empty":
    n = 0
prices = [rng.randint(1, hi) for _ in range(n)]
if kind == "equal":
    prices = [rng.randint(1, hi)] * n
if kind == "zero":
    off = 0
elif kind == "all":
    off = hi + rng.randint(0, 1)
elif kind == "exact" and n:
    off = rng.choice(prices)
elif kind == "near" and n:
    off = max(0, rng.choice(prices) - 1)
else:
    off = rng.randint(0, hi)
off = min(off, 1000000)
print(n, off)
if n:
    print(*prices)
