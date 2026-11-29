# Args: seed low high [mode]. Prints a length and a width between low and high.
# Modes: any (default), square (length equals width), long (length bigger than width).
import random
import sys

args = sys.stdin.readline().split()
seed, low, high = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
length = rng.randint(low, high)
width = rng.randint(low, high)
if mode == "square":
    width = length
elif mode == "long":
    while low < high and length == width:
        width = rng.randint(low, high)
    length, width = max(length, width), min(length, width)
print(length, width)
