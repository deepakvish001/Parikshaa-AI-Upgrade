import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
b = rng.randint(3, 10)
if kind == "zero":
    d, k = 0, rng.randint(1, 1500)
elif kind == "nonzero":
    d, k = rng.randint(1, b - 1), rng.randint(1, 1500)
elif kind == "power":
    d = rng.choice([0, 0, rng.randint(1, b - 1)])
    p = (b - 1) ** rng.randint(1, 3)
    k = max(1, p + rng.randint(-2, 2))
elif kind == "huge":
    d, k = rng.randint(1, b - 1), rng.randint(10**11, 10**12)
elif kind == "hugezero":
    d, k = 0, rng.randint(10**11, 10**12)
else:
    b, d, k = 3, rng.choice([0, 1, 2]), 10**12
print(b, d, k)
