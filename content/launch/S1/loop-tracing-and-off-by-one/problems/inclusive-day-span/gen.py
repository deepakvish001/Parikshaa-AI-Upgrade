# Args: seed [mode]. Prints "d1 d2": two day numbers of a non-leap year, each from 1 to 365.
# Modes: any (default), nowrap (d1 <= d2), wrap (d2 < d1, the leave crosses New Year),
# long (a span of 300 to 365 days, with or without a wrap).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "nowrap":
    d1 = rng.randint(1, 365)
    d2 = rng.randint(d1, 365)
elif mode == "wrap":
    d1 = rng.randint(2, 365)
    d2 = rng.randint(1, d1 - 1)
elif mode == "long":
    length = rng.randint(300, 365)
    d1 = rng.randint(1, 365)
    d2 = (d1 - 1 + length - 1) % 365 + 1
else:
    d1 = rng.randint(1, 365)
    d2 = rng.randint(1, 365)
print(d1, d2)
