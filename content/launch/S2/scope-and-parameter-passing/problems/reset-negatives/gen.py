# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), zeros (about a third of the balances are exactly 0),
#        allneg (every balance below 0), nonneg (every balance 0 or more).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "zeros":
    a = [0 if rng.random() < 0.34 else rng.randint(lo, hi) for _ in range(n)]
elif mode == "allneg":
    a = [rng.randint(lo, min(hi, -1)) for _ in range(n)]
elif mode == "nonneg":
    a = [rng.randint(max(lo, 0), hi) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
