# Args: seed lo hi dlo dhi [mode]. Prints price p and quantity q in lo..hi and discount d in dlo..dhi.
# Modes: range (default), edges (p and q are each lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, dlo, dhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
if mode == "edges":
    p, q = rng.choice([lo, hi]), rng.choice([lo, hi])
else:
    p, q = rng.randint(lo, hi), rng.randint(lo, hi)
d = rng.randint(dlo, dhi)
print(p, q, d)
