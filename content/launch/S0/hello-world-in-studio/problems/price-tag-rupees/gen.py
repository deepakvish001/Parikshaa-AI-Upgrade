# Args: seed length pmin pmax [mode]. Prints one line: an item name of that length, a space, a price in pmin..pmax.
# Modes: mixed (default, first letter capital), lower, upper, random (any case).
import random
import sys

args = sys.stdin.readline().split()
seed, length, pmin, pmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "mixed"
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"
up = low.upper()
if mode == "lower":
    item = "".join(rng.choice(low) for _ in range(length))
elif mode == "upper":
    item = "".join(rng.choice(up) for _ in range(length))
elif mode == "random":
    item = "".join(rng.choice(low + up) for _ in range(length))
else:
    item = rng.choice(up) + "".join(rng.choice(low) for _ in range(length - 1))
print(item + " " + str(rng.randint(pmin, pmax)))
