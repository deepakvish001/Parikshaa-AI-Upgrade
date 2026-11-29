# Args: seed r c q mode. Prints one test (r * c must be at most 2 * 10^5).
# Modes for the queries:
#   random  - any cell
#   corners - only the 4 corners
#   lastcol - only cells in the last column (j = c)
#   lastrow - only cells in the last row (i = r)
import random
import sys

args = sys.stdin.readline().split()
seed, r, c, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
assert r * c <= 2 * 10 ** 5
rng = random.Random(seed)
lines = [f"{r} {c}"]
for _ in range(r):
    lines.append(" ".join(str(rng.randint(0, 9)) for _ in range(c)))
lines.append(str(q))
for _ in range(q):
    if mode == "corners":
        i, j = rng.choice([1, r]), rng.choice([1, c])
    elif mode == "lastcol":
        i, j = rng.randint(1, r), c
    elif mode == "lastrow":
        i, j = r, rng.randint(1, c)
    else:
        i, j = rng.randint(1, r), rng.randint(1, c)
    lines.append(f"{i} {j}")
print("\n".join(lines))
