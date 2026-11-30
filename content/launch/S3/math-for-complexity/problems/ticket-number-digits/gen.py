# Args: seed t mode. Prints one test.
# Modes: random (pick a digit count 1..19, then n with that many digits), uniform (n anywhere in 1..10^18),
# border (n = 10^k or 10^k - 1 for a random k), nines (n = 10^k - 1 for k in 13..18, breaks log10 on doubles).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LIMIT = 10 ** 18


def one():
    if mode == "uniform":
        return rng.randint(1, LIMIT)
    if mode == "border":
        k = rng.randint(0, 18)
        n = 10 ** k - rng.randint(0, 1)
        return max(n, 1)
    if mode == "nines":
        return 10 ** rng.randint(13, 18) - 1
    d = rng.randint(1, 19)
    if d == 19:
        return LIMIT
    return rng.randint(10 ** (d - 1), 10 ** d - 1)


ns = [one() for _ in range(t)]
print(len(ns))
print("\n".join(map(str, ns)))
