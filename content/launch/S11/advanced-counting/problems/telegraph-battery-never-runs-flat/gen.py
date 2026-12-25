import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
M = 5 * 10**5
if kind == "small":
    b = rng.randint(0, 6)
    a = rng.randint(0, 10)
    k = rng.randint(1, 4)
    s = rng.randint(0, 8)
elif kind == "edge":
    b = rng.randint(1, 5)
    k = rng.randint(1, 4)
    s = rng.randint(0, min(k * b, 8))
    a = min(12, max(0, k * b - s + rng.randint(0, 1)))
elif kind == "big":
    k = rng.randint(1, int(A[2]))
    b = rng.randint(1, min(M, (M + 10**6) // (k + 1)))
    s = rng.randint(0, min(10**6, k * b))
    a = min(M, max(0, k * b - s + rng.randint(0, 1000)))
    b = min(b, (s + a) // k)
elif kind == "wrap":
    k, b = 10**6, 4295 * rng.randint(3, 15)
    s, a = rng.randint(600000, 10**6), rng.randint(0, M)
else:
    s, a, b, k = int(A[2]), int(A[3]), int(A[4]), int(A[5])
print(s, a, b, k)
