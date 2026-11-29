# Args: seed length [mode]. Prints one member name of that length.
# Modes: mixed (default, first letter capital), lower, upper, random (any case).
import random
import sys

args = sys.stdin.readline().split()
seed, length = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mixed"
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"
up = low.upper()
if mode == "lower":
    name = "".join(rng.choice(low) for _ in range(length))
elif mode == "upper":
    name = "".join(rng.choice(up) for _ in range(length))
elif mode == "random":
    name = "".join(rng.choice(low + up) for _ in range(length))
else:
    name = rng.choice(up) + "".join(rng.choice(low) for _ in range(length - 1))
print(name)
