# Args: seed n lo hi [mode]. Prints n, then n whole numbers from lo..hi on one line
# (1 <= n <= 50000, -10^9 <= lo <= hi <= 10^9).
# Modes: any (default); ties = values from 5 numbers only, so the biggest repeats;
#        last = the biggest value is put on the last day; same = every value equal to lo.
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "any"
rng = random.Random(seed)
if mode == "ties":
    pool = [rng.randint(lo, hi) for _ in range(5)]
    vals = [rng.choice(pool) for _ in range(n)]
elif mode == "same":
    vals = [lo] * n
else:
    vals = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "last":
        vals[-1] = hi
        vals = [min(v, hi - 1) if k < n - 1 else v for k, v in enumerate(vals)]
print(n)
print(" ".join(map(str, vals)))
