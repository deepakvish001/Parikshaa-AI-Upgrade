# Args: seed lo hi [mode]. Prints one whole number n with lo <= n <= hi (0 <= lo <= hi <= 999999).
# Modes: any (default), lucky (n is itself a lucky ticket, when one is in range),
# blockend (the last 3 digits of n are 990 to 999, so the search usually runs into the next block of 1000).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)


def s3(x):
    return x // 100 + x // 10 % 10 + x % 10


n = rng.randint(lo, hi)
if mode == "lucky":
    for _ in range(100000):
        m = rng.randint(lo, hi)
        if s3(m // 1000) == s3(m % 1000):
            n = m
            break
elif mode == "blockend":
    for _ in range(1000):
        m = rng.randint(lo, hi) // 1000 * 1000 + rng.randint(990, 999)
        if lo <= m <= hi:
            n = m
            break
print(n)
