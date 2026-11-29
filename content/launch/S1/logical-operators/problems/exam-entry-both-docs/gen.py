# Args: seed [mode]. Prints "a p", two flags that are 0 or 1.
# Modes: any (default), both (1 1), none (0 0), one (exactly one flag is 1), min (0 0), max (1 1).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode in ("both", "max"):
    a, p = 1, 1
elif mode in ("none", "min"):
    a, p = 0, 0
elif mode == "one":
    a = rng.randint(0, 1)
    p = 1 - a
else:
    a, p = rng.randint(0, 1), rng.randint(0, 1)
print(a, p)
