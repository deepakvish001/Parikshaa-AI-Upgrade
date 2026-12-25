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


kind, b = A[1], A[2]
factors = []
if kind == "small":
    n = 1
    while True:
        p = rng.choice([2, 2, 3, 3, 5, 7, 11, 13])
        if n * p > rng.choice([60, 2000, 100000]):
            break
        n *= p
        factors.append(p)
elif kind == "rich":
    factors = [2] * 8 + [3] * 4 + [5] * 2 + [7] * 2 + [11, 13, 17, 19]
elif kind == "distinct":
    factors = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
elif kind == "power":
    factors = [2] * 59
elif kind == "two":
    factors = [prime(999000000, 10**9 - 1), prime(999000000, 10**9 - 1)]
elif kind == "square":
    factors = [prime(999000000, 10**9 - 1)] * 2
elif kind == "prime":
    factors = [prime(10**18 - 10**9, 10**18)]
elif kind == "mixed":
    factors = [prime(10**6, 3 * 10**6), prime(10**6, 3 * 10**6), 2, 2, 3, 3, 5]
else:
    factors = [prime(10**5, 10**6) for _ in range(3)]
n = 1
kept = []
for p in factors:
    if n * p <= 10**18:
        n *= p
        kept.append(p)
cracked = []
for _ in range(b):
    roll = rng.random()
    if roll < 0.04:
        v = rng.choice([1, n])
    else:
        v = 1
        share = rng.choice([0.3, 0.5, 0.7])
        for p in kept:
            if rng.random() < share:
                v *= p
        if v in (1, n) and b > 3:
            v = rng.randint(2, max(2, min(n * 2, 10**18)))
        if roll > 0.9:
            v = rng.randint(1, 10**18)
    cracked.append(v)
print(n, b)
if b:
    print(*cracked)
