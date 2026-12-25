import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, r, k, s, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "rand":
    n = rng.randint(2, n)
    r = rng.randint(1, min(r, n - 1))
    k = rng.randint(1, k)
    s = rng.randint(0, min(s, r, k))
print(n, r, k, s)
