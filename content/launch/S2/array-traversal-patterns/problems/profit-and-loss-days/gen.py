# Args: seed n lo hi [mode]. Prints one test of n daily results in lo..hi.
# Modes: random (default), zeros (about a third of the days are exactly 0).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
a = []
for _ in range(n):
    if mode == "zeros" and rng.random() < 0.33:
        a.append(0)
    else:
        a.append(rng.randint(lo, hi))
print(n)
print(" ".join(map(str, a)))
