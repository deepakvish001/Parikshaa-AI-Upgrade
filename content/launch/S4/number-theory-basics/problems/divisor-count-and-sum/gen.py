# Args: seed q maxx mode. Prints one test: q, then q roll lengths x on 1 line.
# Size note: the statement allows q up to 10^5 and x up to 2 * 10^5. An answer line for a random
# x near 10^5 is about 9 bytes ("8 234567"), so 10^5 such lines pass the 900 KB cap. So the tests
# with q = 10^5 use x <= 9999 (lines of at most 8 bytes), and the tests with x up to 2 * 10^5
# use q up to 8 * 10^4.
# Modes:
#   random  - x uniform in 1..maxx
#   squares - x is a perfect square <= maxx (the pairing walk must not count the root twice)
#   rich    - x is one of the 300 numbers <= maxx with the most divisors
#   primes  - x is a prime <= maxx (exactly 2 divisors)
#   high    - x in maxx - 999..maxx
#   mixed   - 1, squares, primes, rich and random values mixed
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxx = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

squares = [i * i for i in range(1, int(maxx ** 0.5) + 2) if i * i <= maxx]
need_d = mode in ("rich", "primes", "mixed")
if need_d:
    cnt = [0] * (maxx + 1)
    for d in range(1, maxx + 1):
        for k in range(d, maxx + 1, d):
            cnt[k] += 1
    primes = [x for x in range(2, maxx + 1) if cnt[x] == 2] or [1]
    rich = sorted(range(1, maxx + 1), key=lambda x: (-cnt[x], x))[:300]


def one():
    if mode == "squares":
        return rng.choice(squares)
    if mode == "rich":
        return rng.choice(rich)
    if mode == "primes":
        return rng.choice(primes)
    if mode == "high":
        return rng.randint(max(1, maxx - 999), maxx)
    if mode == "mixed":
        r = rng.random()
        if r < 0.1:
            return 1
        if r < 0.35:
            return rng.choice(squares)
        if r < 0.55:
            return rng.choice(primes)
        if r < 0.75:
            return rng.choice(rich)
    return rng.randint(1, maxx)


xs = [one() for _ in range(q)]
print(q)
print(" ".join(map(str, xs)))
