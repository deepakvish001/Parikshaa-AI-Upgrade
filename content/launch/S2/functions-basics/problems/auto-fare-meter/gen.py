# Args: seed t lo hi [mode]. Prints one test: t rides, each a whole number of km in lo..hi.
# Modes: random (default), edges (only 1, 2, 3, 9, 10, 11, 12 inside lo..hi),
#        spread (lengths spread over every digit count, so short, middle and long rides all appear).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
edges = [x for x in [1, 2, 3, 9, 10, 11, 12] if lo <= x <= hi] or [lo, hi]
lines = [str(t)]
for _ in range(t):
    if mode == "edges":
        km = rng.choice(edges)
    elif mode == "spread":
        digits = rng.randint(1, len(str(hi)))
        km = rng.randint(max(lo, 10 ** (digits - 1)), max(lo, min(hi, 10 ** digits - 1)))
    else:
        km = rng.randint(lo, hi)
    lines.append(str(km))
print("\n".join(lines))
