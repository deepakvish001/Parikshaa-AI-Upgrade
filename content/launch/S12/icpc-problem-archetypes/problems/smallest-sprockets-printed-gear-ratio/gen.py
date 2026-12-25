import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
print(n)
for _ in range(n):
    if mode == "small":
        d = rng.randint(1, 4)
        x = rng.randint(1, 3 * 10**d)
    elif mode == "whole":
        d = rng.randint(1, 4)
        x = rng.randint(1, 30) * 10**d + rng.choice([-1, 0, 0, 1])
    elif mode == "ends":
        d = rng.randint(1, 4)
        q = rng.choice([2, 4, 5, 8, 16, 20, 40])
        x = max(1, rng.randint(1, 3 * q) * 10**d // q + rng.choice([-1, 0, 1]))
    elif mode == "tiny":
        d = rng.randint(2, 5)
        x = rng.randint(1, 9)
    elif mode == "big":
        d = 17
        x = rng.randint(1, 10**18)
    elif mode == "bigsmall":
        d = 17
        x = rng.randint(1, 10**9)
    elif mode == "golden":
        d = rng.randint(12, 17)
        x = 1618033988749894848 // 10 ** (18 - d) + rng.randint(-3, 3)
    elif mode == "near":
        d = 17
        q = rng.randint(2, 10**8)
        p = rng.randint(1, 5 * q)
        x = max(1, (2 * p * 10**d + q) // (2 * q) + rng.choice([-1, 0, 1]))
    elif mode == "fixed":
        x, d = rng.choice([(10**18, 17), (1, 17), (3, 17), (99999999999999999, 17), (100000000000000001, 17), (161803398874989485, 17), (61803398874989485, 17), (33333333333333333, 17), (33333333333333334, 17), (142857142857142857, 17), (100000000000000003, 17)])
    else:
        d = rng.randint(1, 17)
        x = rng.randint(1, min(10**18, 100 * 10**d))
    print(x, d)
