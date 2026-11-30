# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), distinct (as many different n as fit, shuffled).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "distinct":
    values = list(range(lo, hi + 1))
    rng.shuffle(values)
    values = values[:t]
    t = len(values)
else:
    values = [rng.randint(lo, hi) for _ in range(t)]
print("\n".join([str(t)] + [str(v) for v in values]))
