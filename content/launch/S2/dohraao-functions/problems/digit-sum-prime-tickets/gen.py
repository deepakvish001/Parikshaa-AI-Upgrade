# Args: seed t minlen maxlen [mode]. Prints one test.
# Every ticket has between minlen and maxlen digits (1..18); 10^18 itself appears in pow10 mode with maxlen 19.
# Modes: random (default), lucky (digit sum is prime), squares (digit sum is 4, 9, 25, 49 or 121),
#        pow10 (1, 10, 100, ...: digit sum 1), mixed (a mix of all four).
import random
import sys

args = sys.stdin.readline().split()
seed, t, minlen, maxlen = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
PRIMES = [p for p in range(2, 163) if all(p % d for d in range(2, p))]
SQUARES = [4, 9, 25, 49, 121]


def with_sum(length, s):
    # A number with exactly `length` digits (first digit at least 1) and digit sum s.
    digits = [1] + [0] * (length - 1)
    left = s - 1
    while left > 0:
        i = rng.randrange(length)
        if digits[i] < 9:
            digits[i] += 1
            left -= 1
    return int("".join(map(str, digits)))


def one(kind):
    length = rng.randint(minlen, min(maxlen, 18))
    if kind == "pow10":
        return 10 ** (rng.randint(minlen, maxlen) - 1)
    if kind == "lucky":
        return with_sum(length, rng.choice([p for p in PRIMES if p <= 9 * length]))
    if kind == "squares":
        good = [q for q in SQUARES if q <= 9 * length]
        if not good:
            return rng.choice([1, 2, 3])
        return with_sum(length, rng.choice(good))
    first = rng.randint(1, 9)
    rest = "".join(str(rng.randint(0, 9)) for _ in range(length - 1))
    return int(str(first) + rest)


lines = [str(t)]
for _ in range(t):
    kind = rng.choice(["random", "lucky", "squares", "pow10"]) if mode == "mixed" else mode
    lines.append(str(one(kind)))
print("\n".join(lines))
