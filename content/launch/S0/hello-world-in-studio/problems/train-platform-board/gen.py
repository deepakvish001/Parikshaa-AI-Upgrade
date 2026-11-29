# Args: seed length lo hi [mode]. Prints a train name of that length and a platform p with lo <= p <= hi.
# Modes for the name: mixed (default, first letter capital), lower, upper, random (any case).
import random
import sys

args = sys.stdin.readline().split()
seed, length, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "mixed"
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"
up = low.upper()
if mode == "lower":
    train = "".join(rng.choice(low) for _ in range(length))
elif mode == "upper":
    train = "".join(rng.choice(up) for _ in range(length))
elif mode == "random":
    train = "".join(rng.choice(low + up) for _ in range(length))
else:
    train = rng.choice(up) + "".join(rng.choice(low) for _ in range(length - 1))
print(train, rng.randint(lo, hi))
