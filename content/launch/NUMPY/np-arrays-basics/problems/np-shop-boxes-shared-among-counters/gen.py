import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kmax, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    a, b = rng.randint(0, hi), rng.randint(0, hi)
    k = rng.randint(1, kmax)
    if kind == "full":
        a = b = hi
    elif kind == "empty1":
        a = 0
    elif kind == "empty2":
        b = 0
    elif kind == "few":
        a, b, k = rng.randint(0, 2), rng.randint(0, 2), kmax
    elif kind == "uneven":
        k = rng.randint(3, kmax)
        a = min(hi, k * rng.randint(1, 3) - 1)
        b = 0
    print(a, b, k)
    print(a, *[rng.randint(1, 100000) for _ in range(a)])
    print(b, *[rng.randint(1, 100000) for _ in range(b)])
