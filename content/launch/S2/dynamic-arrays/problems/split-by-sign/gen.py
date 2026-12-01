# Args: seed n lo hi [mode]. Prints one test: n, then n margins in lo..hi.
# Modes: random (default), zeros (about a third of the margins are 0),
#        nonneg (no negative margin), nonpos (no positive margin).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
a = []
for _ in range(n):
    x = rng.randint(lo, hi)
    if mode == "zeros" and rng.random() < 0.34:
        x = 0
    elif mode == "nonneg":
        x = abs(x)
    elif mode == "nonpos":
        x = -abs(x)
    a.append(x)
print(n)
print(" ".join(map(str, a)))
