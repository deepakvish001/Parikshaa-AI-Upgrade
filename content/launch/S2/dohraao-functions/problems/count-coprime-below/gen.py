# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), prime (every n is a prime in [lo, hi]),
#        power (every n is p^e for a small prime p), semi (n = p * q with two primes near the square root),
#        smooth (n is a product of small primes, many with repeats).
import random
import sys


def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


def prime_at_most(x, lo):
    p = x
    while p >= 2 and not is_prime(p):
        p -= 1
    if p < max(lo, 2):
        p = max(x, 2)
        while not is_prime(p):
            p += 1
    return p


def isqrt(x):
    r = int(x ** 0.5)
    while r * r > x:
        r -= 1
    while (r + 1) * (r + 1) <= x:
        r += 1
    return r


args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]
lines = [str(t)]
for _ in range(t):
    x = rng.randint(lo, hi)
    if mode == "prime":
        x = prime_at_most(x, lo)
    elif mode == "power":
        p = rng.choice(small[:6])
        x = p
        while x * p <= hi and (x < lo or rng.random() < 0.85):
            x *= p
    elif mode == "semi":
        s = isqrt(x)
        p = prime_at_most(max(2, s - rng.randint(0, s // 10 + 1)), 2)
        q = prime_at_most(max(2, x // p), 2)
        x = p * q
        if x < lo:
            x = lo
    elif mode == "smooth":
        x = 1
        while True:
            p = rng.choice(small)
            if x * p > hi:
                break
            x *= p
        if x < lo:
            x = lo
    x = min(max(x, lo), hi)
    lines.append(str(x))
print("\n".join(lines))
