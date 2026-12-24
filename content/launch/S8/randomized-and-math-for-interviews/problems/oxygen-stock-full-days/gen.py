import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, amax, dmax, bmax, kind = A[1], A[2], A[3], A[4], A[5]
print(q)
for _ in range(q):
    a = rng.randint(1, amax)
    d = rng.randint(0, dmax)
    b = rng.randint(0, bmax)
    if kind == "edge":
        k = rng.randint(1, 1400000000)
        a, d = rng.randint(1, 3), 1
        b = k * a + d * k * (k - 1) // 2 - rng.randint(0, 1)
    elif kind == "flat":
        a, d, b = rng.randint(1, 3), 0, bmax - rng.randint(0, 100)
    print(a, d, b)
