# Args: seed slo shi blo bhi [mode]. Prints "s b" with s in slo..shi and b in blo..bhi.
# Modes: range (default), exact (s is a multiple of b), left (s leaves a remainder when divided by b),
# edges (s is slo or shi, b is blo or bhi).
import random
import sys

args = sys.stdin.readline().split()
seed, slo, shi, blo, bhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        s, b = rng.choice([slo, shi]), rng.choice([blo, bhi])
    else:
        s, b = rng.randint(slo, shi), rng.randint(blo, bhi)
        if mode == "exact":
            s = max(s // b, 1) * b
            if s > shi:
                continue
        if mode == "left" and s % b == 0:
            continue
    break
print(s, b)
