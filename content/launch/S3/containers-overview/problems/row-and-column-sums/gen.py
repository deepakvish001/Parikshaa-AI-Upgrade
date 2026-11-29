# Args: seed r c mode. Prints one test (r * c must be at most 8 * 10^4).
# Modes: random (-10^9..10^9), max (every cell 10^9), min (every cell -10^9),
# big (cells near +-10^9, so sums pass 2^31 in both directions), small (-9..9).
import random
import sys

args = sys.stdin.readline().split()
seed, r, c = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
B = 10**9


def cell():
    if mode == "max":
        return B
    if mode == "min":
        return -B
    if mode == "big":
        return rng.choice([1, -1]) * rng.randint(B - 1000, B) if rng.random() < 0.3 else rng.randint(B - 1000, B)
    if mode == "small":
        return rng.randint(-9, 9)
    return rng.randint(-B, B)


print(r, c)
print("\n".join(" ".join(str(cell()) for _ in range(c)) for _ in range(r)))
