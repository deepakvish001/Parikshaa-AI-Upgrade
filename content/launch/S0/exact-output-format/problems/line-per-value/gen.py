# Args: seed minlen maxlen [mode]. Prints one line with 3 words, each of length minlen..maxlen.
# Modes: mixed (default, first letter capital), lower, upper, random (any case).
import random
import sys

args = sys.stdin.readline().split()
seed, minlen, maxlen = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "mixed"
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"
up = low.upper()


def word(n):
    if mode == "lower":
        return "".join(rng.choice(low) for _ in range(n))
    if mode == "upper":
        return "".join(rng.choice(up) for _ in range(n))
    if mode == "random":
        return "".join(rng.choice(low + up) for _ in range(n))
    return rng.choice(up) + "".join(rng.choice(low) for _ in range(n - 1))


print(" ".join(word(rng.randint(minlen, maxlen)) for _ in range(3)))
