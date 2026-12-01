# Args: seed k lo hi [mode]. Prints one test: k non-zero numbers in lo..hi, then the 0 marker.
# Modes: random (default), same (every number equal), sign (signs alternate + - + -).
import random
import sys

args = sys.stdin.readline().split()
seed, k, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def pick():
    while True:
        x = rng.randint(lo, hi)
        if x != 0:
            return x


if mode == "same":
    x = pick()
    v = [x] * k
elif mode == "sign":
    v = [abs(pick()) * (1 if i % 2 == 0 else -1) for i in range(k)]
else:
    v = [pick() for _ in range(k)]
print(" ".join(map(str, v + [0])))
