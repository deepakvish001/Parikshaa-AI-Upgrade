import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]


def prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


def next_prime(n):
    while not prime(n):
        n += 1
    return n


print(t)
for i in range(t):
    if kind == "tiny":
        m = rng.randint(2, 50)
    elif kind == "shaped":
        m = rng.choice([2, 4, 9, 25, 27, 49, 81, 18, 50, 54, 98, 7, 11, 13, 23, 31, 41, 62, 74, 8, 16, 12, 15, 36, 100])
    elif kind == "primes":
        m = next_prime(rng.randint(3, 90))
    elif kind == "large":
        m = rng.randint(10**8, 10**9)
    elif kind == "primebig":
        m = next_prime(rng.randint(5 * 10**8, 999999000))
    elif kind == "double":
        m = rng.choice([2 * next_prime(rng.randint(10**8, 499999000)), 2 * 3**18, 3**18, 2 * 31607**2 // 2, 31607**2 // 1])
        m = min(m, 10**9)
    else:
        m = rng.choice([999999937, 2 * 499999993, 3**18, 2 * 3**18, 29989**2, 1000000000, 2 * 3 * 5 * 7 * 11 * 13 * 17 * 19 * 23, 2**29])
    if kind in ("tiny", "shaped", "primes"):
        x = rng.choice([1, m - 1, rng.randint(1, m - 1)])
    else:
        x = rng.choice([m - 1, rng.randint(1, m - 1), m - rng.randint(1, min(30, m - 1))])
    print(m, x)
