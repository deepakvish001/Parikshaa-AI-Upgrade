# Args: seed lo hi [mode]. Prints one whole number n with lo <= n <= hi (and 1 <= n <= 10^18).
# Modes: any (default), pow (a power of 2), below (a power of 2 minus 1), above (a power of 2 plus 1).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
if mode in ("pow", "below", "above"):
    shift = {"pow": 0, "below": -1, "above": 1}[mode]
    ks = [k for k in range(0, 61) if lo <= 2 ** k + shift <= hi]
    n = 2 ** rng.choice(ks) + shift if ks else rng.randint(lo, hi)
else:
    n = rng.randint(lo, hi)
print(n)
