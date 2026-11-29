# Args: seed t lo hi [mode]. Prints one test: t depths d in lo..hi.
# Modes: random (default), zeros (about a quarter of the depths are 0).
# The last depth is never 0, so the output never ends with an empty line.
# Keep t * hi <= 200000 so the sum of the depths stays within the limit.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
ds = []
for _ in range(t):
    if mode == "zeros" and rng.random() < 0.25:
        ds.append(0)
    else:
        ds.append(rng.randint(lo, hi))
if ds[-1] == 0:
    ds[-1] = max(1, hi)
print("\n".join([str(t)] + [str(d) for d in ds]))
