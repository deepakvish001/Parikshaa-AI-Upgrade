# Args: seed length roll room [mode]. Prints one line: name roll room.
# length, roll and room are a number, or "r" for random in the full range,
# or "hi" for the top of the range (roll 900000..1000000, room 400..500).
# Modes: mixed (default, first letter capital), lower, upper, random (any case).
import random
import sys

args = sys.stdin.readline().split()
rng = random.Random(int(args[0]))


def pick(arg, lo, hi, top):
    if arg == "r":
        return rng.randint(lo, hi)
    if arg == "hi":
        return rng.randint(top, hi)
    return int(arg)


length = pick(args[1], 1, 20, 18)
roll = pick(args[2], 1, 1000000, 900000)
room = pick(args[3], 1, 500, 400)
mode = args[4] if len(args) > 4 else "mixed"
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
print(name, roll, room)
