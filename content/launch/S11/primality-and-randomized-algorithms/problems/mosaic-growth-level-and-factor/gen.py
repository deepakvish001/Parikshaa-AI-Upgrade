import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
def prime(lo, hi):
    while True:
        x = rng.randint(lo, hi)
        if is_p(x):
            return x


def is_p(n):
    if n < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def power(limit):
    p = prime(2, rng.choice([7, 60, 2000, 10**6]))
    k = 1
    while p ** (k + 1) <= limit and rng.random() < 0.85:
        k += 1
    return p ** k


PSEUDO = [2047, 341, 561, 41041, 825265, 1194649, 12327121, 1373653, 25326001, 3215031751, 321197185, 5394826801,
          232250619601, 2152302898747, 3474749660383, 9746347772161, 341550071728321]
t = A[1]
out = []
for _ in range(t):
    if kind == "small":
        v = rng.randint(1, rng.choice([30, 300, 100000]))
    elif kind == "powers":
        v = power(10**9) + rng.choice([0, 0, 0, 1, -1])
    elif kind == "semi":
        v = prime(2, 3000) ** rng.randint(1, 2) * prime(2, 3000) ** rng.randint(1, 2)
    elif kind == "bigpow":
        v = power(10**18)
    elif kind == "bigprime":
        v = prime(10**18 - 10**9, 10**18)
    elif kind == "bigsquare":
        v = prime(999000000, 10**9 - 1) ** 2
    elif kind == "bigsemi":
        v = prime(999000000, 10**9 - 1) * prime(999000000, 10**9 - 1)
    elif kind == "cube":
        v = prime(990000, 10**6) ** 3
    elif kind == "pseudo":
        v = rng.choice(PSEUDO)
    elif kind == "near":
        v = min(10**18, max(1, power(10**18) + rng.choice([-2, -1, 1, 2])))
    else:
        v = rng.choice([2**59, 3**37, 7**21, 10**18, 6**23, 2**58 + 1, 999999999999999989, 1])
    out.append(max(1, v))
print(t)
print(*out, sep="\n")
