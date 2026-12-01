# Args: seed length qmin qmax pmin pmax [mode]. Prints one line: item qty price.
# Modes: mixed (default, first letter capital), lower, upper, random (any case).
import random
import sys

args = sys.stdin.readline().split()
seed, length = int(args[0]), int(args[1])
qmin, qmax, pmin, pmax = int(args[2]), int(args[3]), int(args[4]), int(args[5])
mode = args[6] if len(args) > 6 else "mixed"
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
print(f"{item} {rng.randint(qmin, qmax)} {rng.randint(pmin, pmax)}")
