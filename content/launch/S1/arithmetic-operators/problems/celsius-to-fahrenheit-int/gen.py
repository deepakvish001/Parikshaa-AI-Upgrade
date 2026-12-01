# Args: seed lo hi [mode]. Prints a temperature C that is a multiple of 5, in lo..hi (lo and hi are multiples of 5).
# Modes: range (default, any multiple of 5 in lo..hi), edges (the value is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    c = rng.choice([lo, hi])
else:
    c = rng.randint(lo // 5, hi // 5) * 5
print(c)
