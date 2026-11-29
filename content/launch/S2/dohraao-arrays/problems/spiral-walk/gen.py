# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), index (cell (r, c) holds (r * m + c) % 100, easy to follow by eye).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "index":
    g = [[(r * m + c) % 100 for c in range(m)] for r in range(n)]
else:
    g = [[rng.randint(lo, hi) for _ in range(m)] for _ in range(n)]
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
print("\n".join(lines))
