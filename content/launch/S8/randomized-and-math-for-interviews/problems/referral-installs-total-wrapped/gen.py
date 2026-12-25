import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, nmax, big, kind = A[1], A[2], A[3], A[4]
print(q)
for _ in range(q):
    a = rng.randint(1, big)
    r = rng.randint(1, big)
    n = rng.randint(max(1, nmax - nmax // 10), nmax) if kind == "top" else rng.randint(1, nmax)
    m = rng.randint(max(1, big - big // 10), big) if kind == "top" else rng.randint(1, big)
    print(a, r, n, m)
