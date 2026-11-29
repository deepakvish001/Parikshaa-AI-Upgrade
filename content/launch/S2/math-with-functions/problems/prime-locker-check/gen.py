# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), prime (only primes in lo..hi), square (squares of primes in lo..hi),
#        mix (a mix of 1, small primes, primes in lo..hi, squares of primes and random numbers).
import random
import sys


def is_prime(n):
    # Deterministic Miller-Rabin for n < 3.4 * 10^14 (bases 2, 3, 5, 7, 11, 13, 17).
    if n < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17):
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in (2, 3, 5, 7, 11, 13, 17):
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


def prime_in(rng, lo, hi):
    x = rng.randint(lo, hi)
    y = x
    while y <= hi:
        if is_prime(y):
            return y
        y += 1
    y = x
    while y >= lo:
        if is_prime(y):
            return y
        y -= 1
    return 2


def isqrt_ceil(n):
    r = int(n ** 0.5)
    while r * r < n:
        r += 1
    while r > 0 and (r - 1) * (r - 1) >= n:
        r -= 1
    return r


def square_in(rng, lo, hi):
    a = max(2, isqrt_ceil(lo))
    b = int(hi ** 0.5)
    while (b + 1) * (b + 1) <= hi:
        b += 1
    while b * b > hi:
        b -= 1
    p = prime_in(rng, a, b)
    return p * p


args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
vals = []
for _ in range(t):
    if mode == "prime":
        v = prime_in(rng, lo, hi)
    elif mode == "square":
        v = square_in(rng, lo, hi)
    elif mode == "mix":
        r = rng.random()
        if r < 0.15:
            v = 1
        elif r < 0.3:
            v = prime_in(rng, 2, 100)
        elif r < 0.55:
            v = prime_in(rng, lo, hi)
        elif r < 0.75:
            v = square_in(rng, max(lo, 4), hi)
        else:
            v = rng.randint(lo, hi)
    else:
        v = rng.randint(lo, hi)
    vals.append(v)
print("\n".join([str(t)] + [str(v) for v in vals]))
