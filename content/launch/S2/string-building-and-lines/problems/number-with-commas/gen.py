# Args: seed t [mode]. Prints one test: t integers in -10^18..10^18, one per line.
# Modes: random (default: a random number of digits 1..18, random sign, sometimes 0 or +-10^18),
#        small (|x| < 10^4), neg (all negative), long (17 to 19 digits), threes (3, 6, 9, ... digits),
#        zeros (many zeros among small numbers).
import random
import sys

args = sys.stdin.readline().split()
seed, t = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
BIG = 10**18


def with_digits(d):
    if d >= 19:
        return BIG
    if d == 1:
        return rng.randint(0, 9)
    return rng.randint(10 ** (d - 1), 10**d - 1)


nums = []
for _ in range(t):
    r = rng.random()
    if mode == "small":
        x = rng.randint(-9999, 9999)
    elif mode == "zeros":
        x = 0 if r < 0.4 else rng.randint(-2000, 2000)
    elif mode == "long":
        x = with_digits(rng.choice([17, 18, 18, 18, 19])) * rng.choice([-1, 1])
    elif mode == "threes":
        x = with_digits(rng.choice([3, 6, 9, 12, 15, 18])) * rng.choice([-1, 1])
    else:
        if r < 0.03:
            x = 0
        elif r < 0.06:
            x = rng.choice([BIG, -BIG])
        else:
            x = with_digits(rng.randint(1, 18)) * rng.choice([-1, 1])
    if mode == "neg":
        x = -abs(with_digits(rng.randint(1, 19)))
        if x == 0:
            x = -7
    nums.append(x)
print(t)
print("\n".join(map(str, nums)))
