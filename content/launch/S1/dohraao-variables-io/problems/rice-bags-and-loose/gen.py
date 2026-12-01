# Args: seed glo ghi blo bhi [mode]. Prints "g b" with g in glo..ghi and b in blo..bhi.
# Modes: range (default), exact (g is a multiple of b, so nothing is loose), short (g < b, so no bag is full),
# edges (g is glo or ghi, b is blo or bhi).
import random
import sys

args = sys.stdin.readline().split()
seed, glo, ghi, blo, bhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
if mode == "edges":
    g, b = rng.choice([glo, ghi]), rng.choice([blo, bhi])
else:
    b = rng.randint(blo, bhi)
    if mode == "exact":
        g = b * rng.randint(glo // b, ghi // b)
    elif mode == "short":
        g = rng.randint(0, b - 1)
    else:
        g = rng.randint(glo, ghi)
g = max(0, min(g, 10 ** 12))
print(g, b)
