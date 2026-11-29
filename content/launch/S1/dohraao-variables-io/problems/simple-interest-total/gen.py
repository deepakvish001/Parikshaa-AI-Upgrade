# Args: seed plo phi rlo rhi tlo thi [mode]. Prints "P r t" with each value in its range.
# Modes: range (default), edges (each value is its low or its high end).
import random
import sys

args = sys.stdin.readline().split()
seed, plo, phi, rlo, rhi, tlo, thi = (int(x) for x in args[:7])
mode = args[7] if len(args) > 7 else "range"
rng = random.Random(seed)
if mode == "edges":
    P = rng.choice([plo, phi])
    r = rng.choice([rlo, rhi])
    t = rng.choice([tlo, thi])
else:
    P = rng.randint(plo, phi)
    r = rng.randint(rlo, rhi)
    t = rng.randint(tlo, thi)
print(P, r, t)
