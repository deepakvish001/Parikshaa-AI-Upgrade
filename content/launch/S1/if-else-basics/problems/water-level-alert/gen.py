# Args: seed llo lhi dlo dhi [mode]. Prints "L D" with L in llo..lhi and D in dlo..dhi.
# Modes: range (default), above (L > D), below (L < D), equal (L == D, both in the overlap), edges (each at its min or max).
import random
import sys

args = sys.stdin.readline().split()
seed, llo, lhi, dlo, dhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        L, D = rng.choice([llo, lhi]), rng.choice([dlo, dhi])
    elif mode == "equal":
        L = D = rng.randint(max(llo, dlo), min(lhi, dhi))
    else:
        L, D = rng.randint(llo, lhi), rng.randint(dlo, dhi)
        if mode == "above" and not L > D:
            continue
        if mode == "below" and not L < D:
            continue
    break
print(L, D)
