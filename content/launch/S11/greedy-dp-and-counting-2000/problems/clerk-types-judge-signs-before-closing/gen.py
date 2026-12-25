import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]
print(n, T)
for i in range(n):
    hi = max(1, T // 2)
    a, b, v = rng.randint(1, hi), rng.randint(1, hi), rng.randint(1, 20)
    if kind == "small":
        k = max(1, T // 5)
        a, b = rng.randint(1, k), rng.randint(1, k)
    elif kind == "clerk":
        b = rng.randint(1, a)
    elif kind == "judge":
        a = rng.randint(1, b)
    elif kind == "equalv":
        v = 7
    elif kind == "big":
        k = max(1, T // 8)
        a, b = rng.randint(1, k), rng.randint(1, k)
        v = rng.randint(999000, 1000000)
    elif kind == "mirror":
        k = max(1, T // 4)
        a = rng.randint(1, k)
        b = k + 1 - a
        v = a + b
    elif kind == "same":
        a, b = max(1, T // 9), max(1, T // 7)
    elif kind == "over":
        a = rng.randint(max(1, T - 1), max(1, T))
        b = rng.randint(1, max(1, T // 3))
    elif kind == "tight":
        k = max(1, T // 6)
        a, b = rng.randint(1, k), rng.randint(1, k)
        v = a + b + rng.randint(0, 1)
    elif kind == "one":
        a, b = 1, 1
    elif kind == "wide":
        a, b = rng.randint(1, 250), rng.randint(1, 250)
    print(a, b, v)
