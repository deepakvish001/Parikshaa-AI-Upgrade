# Args: seed nlo nhi [mode]. Prints a day d (0..6) and a number of days n in nlo..nhi.
# Modes: range (default), edges (d is 0 or 6, n is nlo or nhi).
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    d, n = rng.choice([0, 6]), rng.choice([nlo, nhi])
else:
    d, n = rng.randint(0, 6), rng.randint(nlo, nhi)
print(d, n)
