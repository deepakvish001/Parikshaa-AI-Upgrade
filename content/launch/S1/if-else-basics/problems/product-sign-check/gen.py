# Args: seed lo hi [mode]. Prints "a b" where the size of each number is in lo..hi and each sign is random.
# Modes: range (default), zero (one of the 2 numbers is 0, the other is random), edges (each size is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)


def size():
    return rng.choice([lo, hi]) if mode == "edges" else rng.randint(lo, hi)


a = size() * rng.choice([1, -1])
b = size() * rng.choice([1, -1])
if mode == "zero":
    if rng.randint(0, 1):
        a = 0
    else:
        b = 0
print(a, b)
