# Args: seed q maxx mode. Prints one test: q, then q values x on 1 line.
# Size note: the statement allows q up to 10^5 and x up to 10^6. An output line for a random x near
# 10^6 is about 16 bytes, so 10^5 such lines would pass the 900 KB cap. So the tests with q near
# 10^5 use short lines (primes below 1000, prime powers, or x <= 1000 with q = 8 * 10^4), and the
# tests with random or smooth x up to 10^6 use q up to 4.5 * 10^4. The big-prime tests use
# q = 9 * 10^4 (lines of 9 bytes).
# Modes:
#   random  - x uniform in 1..maxx
#   primes  - x is a random prime <= maxx (the line is "x^1")
#   bigp    - x is a random prime in the top 2% of 1..maxx (the slowest case for trial division)
#   smooth  - x is a product of primes <= 13 that stays <= maxx (many factors, big exponents)
#   powers  - x is p^k <= maxx for a small prime p (1 factor with a big exponent)
#   ones    - x = 1 everywhere, with an occasional 2
#   mixed   - 1, primes, powers and random values mixed
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxx = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def primes_upto(m):
    s = bytearray([1]) * (m + 1)
    s[0] = 0
    if m >= 1:
        s[1] = 0
    p = 2
    while p * p <= m:
        if s[p]:
            s[p * p::p] = bytes(len(range(p * p, m + 1, p)))
        p += 1
    return [i for i in range(m + 1) if s[i]]


def smooth():
    x = 1
    while True:
        p = rng.choice([2, 2, 2, 3, 3, 5, 7, 11, 13])
        if x * p > maxx:
            return x if x > 1 or maxx < 2 else 2
        x *= p
        if rng.random() < 0.08:
            return x


def power():
    p = rng.choice([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31])
    if p > maxx:
        return 1
    x = p
    k = rng.randint(1, 20)
    for _ in range(k - 1):
        if x * p > maxx:
            break
        x *= p
    return x


ps = primes_upto(maxx) if mode in ("primes", "bigp", "mixed") else []
if mode == "primes":
    xs = [rng.choice(ps) for _ in range(q)]
elif mode == "bigp":
    top = [p for p in ps if p >= maxx * 0.98] or ps
    xs = [rng.choice(top) for _ in range(q)]
elif mode == "smooth":
    xs = [smooth() for _ in range(q)]
elif mode == "powers":
    xs = [power() for _ in range(q)]
elif mode == "ones":
    xs = [1 if rng.random() < 0.9 else 2 for _ in range(q)]
elif mode == "mixed":
    xs = []
    for _ in range(q):
        r = rng.random()
        if r < 0.15:
            xs.append(1)
        elif r < 0.4 and ps:
            xs.append(rng.choice(ps))
        elif r < 0.6:
            xs.append(power())
        elif r < 0.8:
            xs.append(smooth())
        else:
            xs.append(rng.randint(1, maxx))
else:
    xs = [rng.randint(1, maxx) for _ in range(q)]
print(q)
print(" ".join(map(str, xs)))
