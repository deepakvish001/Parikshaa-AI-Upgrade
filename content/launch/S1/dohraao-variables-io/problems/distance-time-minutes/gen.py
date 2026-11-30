# Args: seed dlo dhi slo shi [mode]. Prints "d s" with d in dlo..dhi and s in slo..shi.
# Modes: range (default), edges (each of d and s is its low or its high end),
# tie (the exact time d * 60 / s ends in .5, so it must round up; uses s = 120 * j and d = odd * j).
import random
import sys

args = sys.stdin.readline().split()
seed, dlo, dhi, slo, shi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
if mode == "edges":
    d = rng.choice([dlo, dhi])
    s = rng.choice([slo, shi])
elif mode == "tie":
    j = rng.randint(1, 8)
    s = 120 * j
    k = rng.randint(0, max(0, (dhi // j - 1) // 2))
    d = (2 * k + 1) * j
    d = max(min(d, dhi), 1)
else:
    d = rng.randint(dlo, dhi)
    s = rng.randint(slo, shi)
print(d, s)
