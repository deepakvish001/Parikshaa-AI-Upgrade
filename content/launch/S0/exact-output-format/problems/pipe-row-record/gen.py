# Args: seed rmin rmax length mmin mmax [mode]. Prints one line: roll name marks.
# Modes: mixed (default, first letter capital), lower, upper, random (any case).
import random
import sys

args = sys.stdin.readline().split()
seed, rmin, rmax, length, mmin, mmax = (int(a) for a in args[:6])
mode = args[6] if len(args) > 6 else "mixed"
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
print(f"{rng.randint(rmin, rmax)} {name} {rng.randint(mmin, mmax)}")
