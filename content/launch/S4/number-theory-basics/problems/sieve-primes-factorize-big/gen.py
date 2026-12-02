# Args: seed q maxx mode. Prints one test: "q", then q numbers x, 1 per line.
# Modes:
#   random  - x uniform in 1..maxx
#   primes  - primes just below random values near maxx (the slowest case: no factor <= 10^6)
#   semi    - p * q for 2 primes p, q in (sqrt(maxx) / 3, sqrt(maxx)], so both are above 10^5
#             when maxx = 10^12 (a sieve that stops at 10^5 calls such a number prime)
#   smooth  - products of small primes, many divisors
#   bigleft - a small number times a prime above 10^6, so a leftover prime remains
#   squares - p^2 and p^3 for primes p, so the exponent of a large prime is above 1
#   mixed   - each x picks one of the modes above
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxx = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def is_prime(n):
    if n < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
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


def prime_below(v):
    v = max(v, 2)
    while not is_prime(v):
        v -= 1
        if v < 2:
            return 2
    return v


SMALL = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
root = int(maxx ** 0.5)
while (root + 1) * (root + 1) <= maxx:
    root += 1
while root * root > maxx:
    root -= 1


def one(m):
    if m == "primes":
        return prime_below(rng.randint(max(2, maxx - maxx // 50), maxx))
    if m == "semi" and root >= 4:
        p = prime_below(rng.randint(max(2, root // 3), root))
        r = prime_below(rng.randint(max(2, root // 3), maxx // p))
        return p * r
    if m == "smooth":
        v = 1
        for _ in range(60):
            p = rng.choice(SMALL[:rng.randint(1, len(SMALL))])
            if v * p > maxx:
                break
            v *= p
        return v
    if m == "bigleft" and maxx >= 2000000:
        k = rng.randint(1, 50)
        return k * prime_below(rng.randint(max(2, maxx // k // 2), maxx // k))
    if m == "squares" and root >= 2:
        p = prime_below(rng.randint(2, root))
        v = p * p
        if v * p <= maxx and rng.random() < 0.3:
            v *= p
        return v
    return rng.randint(1, maxx)


xs = []
for _ in range(q):
    m = mode
    if mode == "mixed":
        m = rng.choice(["random", "primes", "semi", "smooth", "bigleft", "squares"])
    xs.append(one(m))
print(q)
print("\n".join(map(str, xs)))
