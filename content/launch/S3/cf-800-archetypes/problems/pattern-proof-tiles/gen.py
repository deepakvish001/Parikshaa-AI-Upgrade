# Args: seed t mode. Prints one input: t, then t widths n (1 <= n <= 60), 1 per line.
# Modes:
#   small - n from 1 to 14 (the brute force checks these)
#   mid   - n from 20 to 40 (int overflows from n = 32)
#   big   - n from 45 to 60 (double rounding shows from n = 52)
#   all   - every n from 1 to 60 once, shuffled (t is ignored)
#   any   - n from 1 to 60
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "any"
rng = random.Random(seed)
if mode == "all":
    vals = list(range(1, 61))
    rng.shuffle(vals)
else:
    lo, hi = {"small": (1, 14), "mid": (20, 40), "big": (45, 60)}.get(mode, (1, 60))
    vals = [rng.randint(lo, hi) for _ in range(t)]
print("\n".join([str(len(vals))] + [str(v) for v in vals]))
