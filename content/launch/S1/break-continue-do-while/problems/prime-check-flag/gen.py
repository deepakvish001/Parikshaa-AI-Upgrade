# Args: seed lo hi [mode]. Prints one whole number n (the locker code).
# Modes: any (default, lo <= n <= hi), prime (a prime p with lo <= p <= hi),
# semi (p * q for primes lo <= p <= q <= hi), square (p * p for a prime lo <= p <= hi).
import random
import sys


def is_prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


def prime_in(rng, lo, hi):
    while True:
        p = rng.randint(lo, hi)
        if is_prime(p):
            return p


args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
if mode == "prime":
    print(prime_in(rng, lo, hi))
elif mode == "semi":
    p = prime_in(rng, lo, hi)
    q = prime_in(rng, p, hi)
    print(p * q)
elif mode == "square":
    p = prime_in(rng, lo, hi)
    print(p * p)
else:
    print(rng.randint(lo, hi))
