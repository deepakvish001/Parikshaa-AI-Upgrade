# Args: seed [mode]. Prints one English letter, capital or small.
# Modes: any (default), light (R, Y or G), lower (r, y or g), other (any letter except R, Y, G, r, y, g).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
if mode == "light":
    c = rng.choice("RYG")
elif mode == "lower":
    c = rng.choice("ryg")
elif mode == "other":
    c = rng.choice([x for x in LETTERS if x not in "RYGryg"])
else:
    c = rng.choice(LETTERS)
print(c)
