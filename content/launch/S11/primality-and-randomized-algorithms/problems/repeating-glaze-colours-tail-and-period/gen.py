import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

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


def prime(lo, hi):
    while True:
        x = rng.randint(lo, hi)
        if is_p(x):
            return x


def big():
    return rng.choice([prime(999000000, 10**9 - 1) ** 2, prime(999000000, 10**9 - 1) * prime(999000000, 10**9 - 1)])


t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        n = rng.randint(1, rng.choice([10, 100, 5000]))
        a = rng.randint(0, rng.choice([2, 20, 10000]))
    elif kind == "shared":
        n = 1
        primes = rng.sample([2, 3, 5, 7], 2)
        for p in primes + [rng.choice([11, 13, 1])]:
            n *= p ** rng.randint(1, 3)
        a = rng.choice(primes) ** rng.randint(1, 4) * rng.choice([1, 1, 3, 11, 29])
    elif kind == "squares":
        p = rng.choice([3, 5, 7, 11, 13])
        n = p ** rng.randint(2, 4) * rng.choice([1, 2, 4, 9])
        a = rng.choice([p + 1, p * p + 1, p - 1, n - 1, 1, p, rng.randint(2, 50)])
    elif kind == "deep":
        k = rng.randint(30, 59)
        n = 2**k
        a = rng.choice([2, 4, 6, 8, 12, 2**rng.randint(5, 40), 3, 5, 10**18, 0])
        if rng.random() < 0.3:
            n = 3 ** rng.randint(20, 37)
            a = rng.choice([3, 9, 2, 4, n + 3])
    elif kind == "hard":
        n = big()
        a = rng.choice([2, 3, 10, rng.randint(2, 10**18), n - 1, 1])
    elif kind == "part":
        p = prime(999000000, 10**9 - 1)
        n = p * prime(999000000, 10**9 - 1)
        a = p * rng.randint(2, 10**8)
    elif kind == "prime":
        n = prime(10**18 - 10**9, 10**18)
        g = rng.randint(2, 10**9)
        a = rng.choice([g, g * g % n, pow(g, 6, n), 10**18 - 1, n, n - 1])
    elif kind == "residue":
        p = prime(10**8, 9 * 10**8)
        q = prime(10**8, 10**9)
        n = p * q * rng.choice([1, 1])
        a = pow(rng.randint(2, 10**9), rng.choice([2, 6, 30, 210]), n)
    else:
        n = rng.choice([1, 2, 10**18, 999999999999999989, 2**59, 897612484786617600])
        a = rng.choice([0, 1, 2, 10, 10**18, n % 10**18, rng.randint(0, 10**18)])
    print(a, min(n, 10**18))
