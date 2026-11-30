# Args: seed t lo hi [mode]. Prints one test: t values of n with lo <= n <= hi.
# Modes: random (default), cycle (lo, lo + 1, ..., hi, then again from lo), big (only 13..hi, past the int limit).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
vals = []
for k in range(t):
    if mode == "cycle":
        vals.append(lo + k % (hi - lo + 1))
    elif mode == "big":
        vals.append(rng.randint(max(lo, 13), hi))
    else:
        vals.append(rng.randint(lo, hi))
print("\n".join([str(t)] + [str(v) for v in vals]))
