# Args: seed q mode. Prints one test: q, then q lines "n k".
# Size: 5 * 10^4 lines of "n k" are at most 10 bytes each, about 500 KB.
# mode (how each question is chosen):
#   tiny   - n in 1..60, k in 1..4
#   small  - n in 1..2000, k in 1..4 (still fine for the brute force)
#   rand   - n in 1..10^6, k in 1..7
#   big    - n in 9 * 10^5..10^6, k in 1..7 (the most work for a slow solution)
#   at     - n is itself a number with exactly k distinct primes (catches counting x < n)
#   large  - n in 9 * 10^5..10^6 and n has a prime factor above 1000 (k = omega(n))
#   seven  - k = 7 or 6 with n around the 8 numbers below 10^6 that have 7 distinct primes
#   primepow - n at or next to a prime power p^e (e >= 2), k = 1 or 2 (repeated primes count once)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
M = 10**6


def omega(x):
    d, c = 2, 0
    while d * d <= x:
        if x % d == 0:
            c += 1
            while x % d == 0:
                x //= d
        d += 1
    return c + (1 if x > 1 else 0)


def big_prime_factor(x):
    d, best = 2, 1
    while d * d <= x:
        while x % d == 0:
            best, x = d, x // d
        d += 1
    return max(best, x)


SEVEN = [510510, 570570, 690690, 746130, 870870, 881790, 903210, 930930]


def one():
    if mode == "tiny":
        return rng.randint(1, 60), rng.randint(1, 4)
    if mode == "small":
        return rng.randint(1, 2000), rng.randint(1, 4)
    if mode == "rand":
        return rng.randint(1, M), rng.randint(1, 7)
    if mode == "big":
        return rng.randint(9 * M // 10, M), rng.randint(1, 7)
    if mode == "at":
        n = rng.randint(2, M)
        return n, omega(n)
    if mode == "large":
        while True:
            n = rng.randint(9 * M // 10, M)
            if big_prime_factor(n) > 1000:
                return n, omega(n)
    if mode == "seven":
        n = rng.choice(SEVEN) + rng.choice([-1, 0, 0, 1])
        return n, rng.choice([6, 7, 7])
    if mode == "primepow":
        b = rng.choice([2, 3, 5, 7, 11, 13, 31, 97, 997])
        e = 2
        while b ** (e + 1) <= M and rng.random() < 0.7:
            e += 1
        return max(1, min(M, b ** e + rng.choice([-1, 0, 0, 1]))), rng.choice([1, 1, 2])
    raise SystemExit("unknown mode " + mode)


lines = [str(q)]
for _ in range(q):
    n, k = one()
    lines.append(f"{n} {k}")
sys.stdout.write("\n".join(lines) + "\n")
