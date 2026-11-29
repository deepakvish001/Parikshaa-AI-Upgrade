# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), ties (each column's top height is copied into a second, later row),
#        lastrow (the last row is the tallest in every column), same (every height equal).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    g = [[v] * m for _ in range(n)]
else:
    g = [[rng.randint(lo, hi) for _ in range(m)] for _ in range(n)]
if mode == "ties" and n >= 2:
    for c in range(m):
        top = max(g[r][c] for r in range(n))
        first = next(r for r in range(n) if g[r][c] == top)
        if first < n - 1:
            g[rng.randint(first + 1, n - 1)][c] = top
if mode == "lastrow":
    for c in range(m):
        g[n - 1][c] = hi
        for r in range(n - 1):
            g[r][c] = min(g[r][c], hi - 1)
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
print("\n".join(lines))
