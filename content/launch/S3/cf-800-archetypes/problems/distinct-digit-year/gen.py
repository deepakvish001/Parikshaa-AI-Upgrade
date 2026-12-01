# Args: seed t mode. Prints one input: t years y, 1 per line.
# Modes:
#   any    - y in 1..9000
#   small  - y in 1..130
#   low    - y in 1..12
#   top    - y in 8950..9000 (the next year can be above 9000)
#   block  - y inside runs where every year repeats a digit (11xx, 22xx, ..., 1000..1022)
#   mixed  - every mode above
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "any"
rng = random.Random(seed)


def one(m):
    if m == "small":
        return rng.randint(1, 130)
    if m == "low":
        return rng.randint(1, 12)
    if m == "top":
        return rng.randint(8950, 9000)
    if m == "block":
        d = rng.randint(1, 8)
        if rng.random() < 0.2:
            return rng.randint(988, 1022)
        return min(9000, d * 1100 + rng.randint(-5, 105))
    if m == "mixed":
        return one(rng.choice(["any", "small", "low", "top", "block"]))
    return rng.randint(1, 9000)


print("\n".join([str(t)] + [str(one(mode)) for _ in range(t)]))
