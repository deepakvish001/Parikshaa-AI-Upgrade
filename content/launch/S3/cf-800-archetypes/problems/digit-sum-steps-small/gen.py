# Args: seed t mode. Prints one input: t, then t values of s (1 <= s <= 60), 1 per line.
# Modes:
#   small  - any s from 1 to 60
#   low    - s from 1 to 17, where short patterns still look right
#   high   - s from 18 to 60: 3 or more digits, or -1
#   edge   - s near the turning points 9, 10, 17, 18, 45, 46
#   all    - every s from 1 to 60 once, shuffled (t is ignored)
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
if mode == "all":
    vals = list(range(1, 61))
    rng.shuffle(vals)
elif mode == "low":
    vals = [rng.randint(1, 17) for _ in range(t)]
elif mode == "high":
    vals = [rng.randint(18, 60) for _ in range(t)]
elif mode == "edge":
    vals = [rng.choice([9, 10, 17, 18, 19, 44, 45, 46, 60]) for _ in range(t)]
else:
    vals = [rng.randint(1, 60) for _ in range(t)]
print("\n".join([str(len(vals))] + [str(v) for v in vals]))
