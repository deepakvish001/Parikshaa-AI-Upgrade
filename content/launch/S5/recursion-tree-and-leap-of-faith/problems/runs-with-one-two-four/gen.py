# Args: seed t lo hi [mode]. Prints one test: t targets n in lo..hi.
# Modes: random (default), max (every n is hi: the most calls), zeros (about a quarter of the n are 0).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
assert 1 <= t <= 10 and 0 <= lo <= hi <= 22

lines = [str(t)]
for _ in range(t):
    if mode == "max":
        n = hi
    elif mode == "zeros" and rng.random() < 0.25:
        n = 0
    else:
        n = rng.randint(lo, hi)
    lines.append(str(n))
print("\n".join(lines))
