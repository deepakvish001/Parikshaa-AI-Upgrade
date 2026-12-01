# Args: seed nlo nhi vmax mode. Prints n (nlo <= n <= nhi) and then n entries with |x| <= vmax.
# Modes: any (from -vmax to vmax), pos (0 to vmax), neg (-vmax to -1), max (all vmax), min (all -vmax),
# zeros (half 0, the rest from -vmax to vmax), late (all from 0 to vmax, but one negative early on).
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, vmax = (int(x) for x in args[:4])
mode = args[4] if len(args) > 4 else "any"
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
vals = []
for i in range(n):
    if mode == "pos":
        x = rng.randint(0, vmax)
    elif mode == "neg":
        x = -rng.randint(1, vmax)
    elif mode == "max":
        x = vmax
    elif mode == "min":
        x = -vmax
    elif mode == "zeros":
        x = 0 if rng.random() < 0.5 else rng.randint(-vmax, vmax)
    elif mode == "late":
        x = rng.randint(0, vmax)
    else:
        x = rng.randint(-vmax, vmax)
    vals.append(x)
if mode == "late" and n >= 2:
    vals[rng.randint(0, min(n - 1, 3))] = -rng.randint(1, vmax)
print(n)
print(" ".join(str(v) for v in vals))
