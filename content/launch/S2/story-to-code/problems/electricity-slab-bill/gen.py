# Args: seed n lo hi [mode]. Prints one test: n, then n meter readings.
# Modes: random (default), edges (readings near the slab edges 0, 100 and 300, kept inside lo..hi).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "edges":
    near = [0, 1, 2, 99, 100, 101, 102, 299, 300, 301, 302]
    pool = [v for v in near if lo <= v <= hi] or [lo]
    a = [rng.choice(pool) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
