import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

p, q, top, kind = A[1], A[2], A[3], A[4]
print(p, q)
for t in range(q):
    if kind == "small":
        n = rng.randint(0, top)
    elif kind == "huge":
        n = rng.randint(10**18 - 10**9, 10**18)
    elif kind == "power":
        e = 1
        while p ** (e + 1) <= top:
            e += 1
        n = max(0, p ** rng.randint(1, e) - rng.randint(0, 1))
    else:
        n = rng.randint(0, top)
    a = rng.randint(0, n)
    b = rng.randint(a, n)
    if kind == "whole":
        a, b = 0, n
    elif kind == "one":
        b = a
    elif kind == "zero":
        a = 0
    elif kind == "huge":
        a = rng.randint(0, n // 4)
        b = rng.randint(n - n // 4, n)
    print(n, a, b)
