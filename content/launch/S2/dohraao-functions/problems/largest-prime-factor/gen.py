# Args: seed t lo hi [mode]. Prints one test: t numbers n with lo <= n <= hi (n >= 2).
# Modes: random (default), prime (n is prime), smooth (every prime factor is below 50),
#        semiprime (n = p * q, two primes near sqrt(hi)), square (n = p * p), twop (n = 2 * p, p prime).
import random
import sys


def is_prime(n):
    # Miller-Rabin with fixed bases: exact for every n below 3 * 10^24.
    if n < 2:
        return False
    small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]
    for p in small:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in small:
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


def prime_in(rng, a, b):
    while True:
        x = rng.randint(a, b)
        if is_prime(x):
            return x


args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
root = int(hi ** 0.5)
out = [str(t)]
for _ in range(t):
    if mode == "prime":
        n = prime_in(rng, lo, hi)
    elif mode == "smooth":
        while True:
            n = 1
            while n * 47 <= hi and rng.random() < 0.9:
                n *= rng.choice([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47])
            if lo <= n <= hi:
                break
    elif mode == "semiprime":
        while True:
            p = prime_in(rng, max(2, root // 2), root)
            q = prime_in(rng, max(2, root // 2), root)
            n = p * q
            if lo <= n <= hi:
                break
    elif mode == "square":
        while True:
            p = prime_in(rng, max(2, int(lo ** 0.5)), root)
            n = p * p
            if lo <= n <= hi:
                break
    elif mode == "twop":
        n = 2 * prime_in(rng, max(2, (lo + 1) // 2), hi // 2)
    else:
        n = rng.randint(lo, hi)
    out.append(str(n))
print("\n".join(out))
