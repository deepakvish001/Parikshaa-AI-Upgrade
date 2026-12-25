import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind = A[1], A[2], A[3], A[4]
if kind == "upto":
    n = rng.randint(1, n)
    m = rng.randint(1, min(m, n))
    k = rng.randint(1, k)
elif kind == "near":
    n -= rng.randint(0, 9)
    k -= rng.randint(0, 999)
print(n, m, k)
