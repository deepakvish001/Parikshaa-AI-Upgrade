import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
k = A[2]
p, q, b = rng.randint(0, 60), rng.randint(1, 30), rng.randint(2, 36)
if kind == "exact":
    b = rng.choice([2, 4, 10, 16, 36])
    q = b ** rng.randint(0, 2)
    p = rng.randint(0, 3000)
elif kind == "whole":
    q = rng.randint(1, 3)
    p = rng.randint(100, 10**9)
elif kind == "zero":
    p = rng.choice([0, q, 2 * q])
elif kind == "less":
    p = rng.randint(0, q - 1)
elif kind == "bigq":
    q = rng.randint(5 * 10**8, 10**9)
    p = rng.randint(0, 10**9)
elif kind == "nearone":
    q = rng.randint(10**9 - 100, 10**9)
    p = q - 1
    b = 36
elif kind == "thirds":
    q = rng.choice([3, 7, 11, 13])
    p = rng.randint(1, 100)
print(p, q, b, k)
