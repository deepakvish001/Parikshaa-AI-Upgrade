# Args: seed t mode. Prints one test.
# Modes: small (n in 1..1000), mid (n in 1..40000, keeps a 10^5-line output under 1 MiB),
# random (any size: a random digit count 1..9, then a random n of that size), big (n near 10^9),
# anti (like mid, but every 1000th n is near 10^9: a loop per question cannot finish, and n * (n + 1) breaks int).
# Keep t <= 50000 for random and big so the output stays under 1 MiB.
import random
import sys

LIMIT = 10 ** 9
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def one(i):
    if mode == "small":
        return rng.randint(1, 1000)
    if mode == "mid":
        return rng.randint(1, 40000)
    if mode == "big":
        return rng.randint(LIMIT - 10 ** 6, LIMIT)
    if mode == "anti":
        return rng.randint(LIMIT - 1000, LIMIT) if i % 1000 == 0 else rng.randint(1, 40000)
    digits = rng.randint(1, 9)
    return rng.randint(10 ** (digits - 1), 10 ** digits - 1)


ns = [one(i) for i in range(t)]
print(len(ns))
print("\n".join(map(str, ns)))
