# Args: seed lo hi mlo mhi [mode]. Prints a and b in lo..hi and m in mlo..mhi.
# Modes: range (default), edges (a and b are each lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, mlo, mhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
if mode == "edges":
    a, b = rng.choice([lo, hi]), rng.choice([lo, hi])
else:
    a, b = rng.randint(lo, hi), rng.randint(lo, hi)
m = rng.randint(mlo, mhi)
print(a, b, m)
