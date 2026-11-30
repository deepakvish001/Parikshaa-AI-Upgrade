# Args: seed length runs wickets [mode]. Prints one line: team runs wickets.
# length, runs and wickets are a number, or "r" for random in the full range; runs may also be "hi" (900..999).
# Modes: mixed (default, first letter capital), lower, upper, random (any case).
import random
import sys

args = sys.stdin.readline().split()
rng = random.Random(int(args[0]))


def pick(arg, lo, hi):
    if arg == "r":
        return rng.randint(lo, hi)
    if arg == "hi":
        return rng.randint(900, 999)
    return int(arg)


length = pick(args[1], 1, 10)
runs = pick(args[2], 0, 999)
wickets = pick(args[3], 0, 10)
mode = args[4] if len(args) > 4 else "mixed"
low = "abcdefghijklmnopqrstuvwxyz"
up = low.upper()
if mode == "lower":
    team = "".join(rng.choice(low) for _ in range(length))
elif mode == "upper":
    team = "".join(rng.choice(up) for _ in range(length))
elif mode == "random":
    team = "".join(rng.choice(low + up) for _ in range(length))
else:
    team = rng.choice(up) + "".join(rng.choice(low) for _ in range(length - 1))
print(team, runs, wickets)
