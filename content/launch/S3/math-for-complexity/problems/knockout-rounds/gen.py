# Args: seed t mode. Prints one test.
# Modes: random (pick a digit count 1..19, then n with that many digits), uniform (n anywhere in 1..10^18),
# small (n in 1..100), pow2 (n = 2^k - 1, 2^k or 2^k + 1), above (n = 2^k + 1 for k in 40..59, breaks log2 on doubles).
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
    if mode == "small":
        return rng.randint(1, 100)
    if mode == "pow2":
        n = 2 ** rng.randint(0, 59) + rng.randint(-1, 1)
        return min(max(n, 1), LIMIT)
    if mode == "above":
        return 2 ** rng.randint(40, 59) + 1
    d = rng.randint(1, 19)
    if d == 19:
        return LIMIT
    return rng.randint(10 ** (d - 1), 10 ** d - 1)


ns = [one() for _ in range(t)]
print(len(ns))
print("\n".join(map(str, ns)))
