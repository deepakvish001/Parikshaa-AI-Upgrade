# Args: seed blo bhi wlo whi [mode]. Prints "b w" with b in blo..bhi and w in wlo..whi.
# Modes: range (default), ok (w <= b), short (w > b), exact (w == b, in the overlap), edges (each at its min or max).
import random
import sys

args = sys.stdin.readline().split()
seed, blo, bhi, wlo, whi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        b, w = rng.choice([blo, bhi]), rng.choice([wlo, whi])
    elif mode == "exact":
        b = w = rng.randint(max(blo, wlo), min(bhi, whi))
    else:
        b, w = rng.randint(blo, bhi), rng.randint(wlo, whi)
        if mode == "ok" and not w <= b:
            continue
        if mode == "short" and not w > b:
            continue
    break
print(b, w)
