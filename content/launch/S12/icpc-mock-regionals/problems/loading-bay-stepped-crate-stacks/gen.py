import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n, d, m = rng.randint(1, 60), rng.randint(1, 5), rng.randint(1, 8)
elif kind == "exact":
    d, m = rng.randint(1, 4), rng.randint(1, 6)
    k, top = rng.randint(2, 12), rng.randint(max(1, m - 1), m + 3)
    n = k * top + d * k * (k - 1) // 2
elif kind == "many":
    n, d, m = rng.choice([360, 720, 840, 1260, 1680]), 1, rng.randint(1, 3)
elif kind == "big":
    n, d, m = rng.randint(10**11, 10**12), rng.randint(1, 3), rng.randint(1, 1000)
elif kind == "longest":
    k = rng.randint(1300000, 1414000)
    n, d, m = k * (k + 1) // 2, 1, 1
elif kind == "smooth":
    n, d, m = 963761198400, rng.choice([1, 2]), 1
elif kind == "steps":
    d = rng.randint(100000, 10**6)
    k = rng.randint(100, 1000)
    n = k * 7 + d * k * (k - 1) // 2
    m = 7
else:
    n, d, m = 10**12, 1, 1
print(n, d, m)
