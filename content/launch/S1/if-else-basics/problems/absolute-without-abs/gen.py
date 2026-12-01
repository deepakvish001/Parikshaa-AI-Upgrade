# Args: seed lo hi [mode]. Prints one whole number x with lo <= x <= hi.
# Modes: range (default), neg (x < 0), pos (x > 0).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    x = rng.randint(lo, hi)
    if mode == "neg" and x >= 0:
        continue
    if mode == "pos" and x <= 0:
        continue
    break
print(x)
