import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n, k = rng.randint(1, 6), rng.randint(1, 5)
elif kind == "two":
    n, k = rng.randint(2, 10), 2
elif kind == "oneday":
    n, k = 1, rng.randint(1, 9)
elif kind == "onedish":
    n, k = rng.randint(2, 8), 1
elif kind == "pair":
    n, k = 2, rng.randint(2, 30)
elif kind == "large":
    n, k = rng.randint(50000, 100000), rng.randint(50000, 100000)
elif kind == "max":
    n, k = 100000, 100000
elif kind == "bin":
    n, k = 100000, 2
else:
    n, k = 99999, 3
print(n, k)
