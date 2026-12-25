import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    loop = rng.randint(0, 1)
    k = rng.randint(2, 30)
    if kind == "small":
        k = rng.randint(2, 6)
        a = rng.randint(0, 8)
        b = a + rng.randint(1, 10)
    elif kind == "whole":
        gaps = k if loop else k - 1
        step = rng.randint(1, 30)
        a = rng.randint(0, 1000 - step * gaps)
        b = a + step * gaps
    elif kind == "drift":
        k = rng.choice([4, 7, 8, 11, 15, 22, 29, 30])
        a = rng.randint(0, 5)
        b = a + rng.choice([1, 1, 2, 3, 7])
    else:
        a = rng.randint(0, 999)
        b = rng.randint(a + 1, 1000)
    print(a, b, k, loop)
