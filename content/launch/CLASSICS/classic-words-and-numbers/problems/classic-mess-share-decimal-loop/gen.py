import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]

def is_prime(p):
    return p > 1 and all(p % d for d in range(2, int(p**0.5) + 1))

def long_prime(limit):
    p = limit
    while True:
        if p != 2 and p != 5 and is_prime(p):
            k, x = 1, 10 % p
            while x != 1:
                k, x = k + 1, x * 10 % p
            if k == p - 1:
                return p
        p -= 1

sa, sb = rng.choice([1, -1]), rng.choice([1, -1])
if kind == "small":
    a, b = rng.randint(0, size), rng.randint(1, size)
elif kind == "ends":
    b = 2 ** rng.randint(0, 8) * 5 ** rng.randint(0, 3)
    a = rng.randint(0, size)
elif kind == "delayed":
    b = 2 ** rng.randint(1, 5) * 5 ** rng.randint(0, 2) * rng.choice([3, 7, 9, 11, 13])
    a = rng.randint(1, size)
elif kind == "below":
    b = rng.randint(2, size)
    a = rng.randint(1, b - 1)
    sa = -sb
elif kind == "whole":
    b = rng.randint(1, size)
    a = b * rng.randint(0, 50)
elif kind == "long":
    b = long_prime(size)
    a = rng.randint(1, 10**12)
    if a % b == 0:
        a -= 1
else:
    a, b = rng.randint(10**11, 10**12), rng.randint(size // 2, size)
print(a * sa, b * sb)
