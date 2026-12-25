import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
q = A[2]
kind = A[3]
print(n, q)
if kind == "same":
    print(*([7] * n))
else:
    print(*[rng.randint(1, 10**6) for _ in range(n)])
for _ in range(q):
    way = rng.choice("FB")
    if kind == "small" or kind == "same":
        k = rng.randint(0, 2 * n)
    elif kind == "whole":
        k = n * rng.randint(0, 3)
    elif kind == "huge":
        k = 10**18 - rng.randint(0, 1000)
    elif kind == "forward":
        way = "F"
        k = rng.randint(0, n)
    elif kind == "back":
        way = "B"
        k = rng.randint(0, 3 * n)
    else:
        k = rng.choice([0, 1, n - 1, n, n + 1, rng.randint(0, 10**18)])
    print(way, k)
