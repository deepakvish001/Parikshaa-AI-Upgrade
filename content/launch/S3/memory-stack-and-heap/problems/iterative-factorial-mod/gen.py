# Args: seed t mode. Prints one test.
# Modes:
#   small  - n in 0..20 (the brute recomputes these instantly)
#   random - n anywhere in 0..10^6
#   big    - n in 999000..10^6 (recomputing n! for every question is far too slow)
#   repeat - only a few different n, asked many times
import random
import sys

NMAX = 10 ** 6
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
pool = [rng.randint(0, NMAX) for _ in range(5)]


def pick():
    if mode == "small":
        return rng.randint(0, 20)
    if mode == "big":
        return rng.randint(NMAX - 1000, NMAX)
    if mode == "repeat":
        return rng.choice(pool)
    return rng.randint(0, NMAX)


lines = [str(t)] + [str(pick()) for _ in range(t)]
print("\n".join(lines))
