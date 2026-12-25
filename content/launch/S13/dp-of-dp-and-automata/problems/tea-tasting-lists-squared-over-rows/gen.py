import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "both":
    n, k = rng.randint(1, n), rng.randint(1, k)
elif kind == "near":
    n, k = n - rng.randint(0, 9), k - rng.randint(0, min(9, k - 1))
elif kind == "power":
    n = 2 ** rng.randint(40, 59)
elif kind == "ones":
    n = 2 ** rng.randint(40, 59) - 1
print(n, k)
