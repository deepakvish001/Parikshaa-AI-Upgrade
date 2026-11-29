# Args: seed t mode. Prints one test.
# Modes: random (any size: a random bit length 1..60, then a random n of that length, at most 10^18),
# small (n in 1..1000), pow (n = 2^k - 1, 2^k or 2^k + 1 near the top, breaks double log2), big (n near 10^18).
import random
import sys

LIMIT = 10 ** 18
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def one():
    if mode == "small":
        return rng.randint(1, 1000)
    if mode == "big":
        return rng.randint(LIMIT - 10 ** 15, LIMIT)
    if mode == "pow":
        k = rng.randint(45, 59)
        return max(1, min(LIMIT, (1 << k) + rng.choice([-1, -1, 0, 1])))
    bits = rng.randint(1, 60)
    return rng.randint(1 << (bits - 1), min((1 << bits) - 1, LIMIT))


ns = [one() for _ in range(t)]
print(len(ns))
print("\n".join(map(str, ns)))
