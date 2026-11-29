# Args: seed length age [mode]. Prints one line: name age.
# length and age are a number, or "r" for random in the full range; age may also be "hi" (100..120).
# Modes: mixed (default, first letter capital), lower, upper, random (any case).
import random
import sys

args = sys.stdin.readline().split()
rng = random.Random(int(args[0]))


def pick(arg, lo, hi):
    if arg == "r":
        return rng.randint(lo, hi)
    if arg == "hi":
        return rng.randint(100, 120)
    return int(arg)


length = pick(args[1], 1, 20)
age = pick(args[2], 1, 120)
mode = args[3] if len(args) > 3 else "mixed"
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
print(name, age)
