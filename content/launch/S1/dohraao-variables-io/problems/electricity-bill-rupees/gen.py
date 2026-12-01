# Args: seed ulo uhi qlo qhi [mode]. Prints "p c q": the units c - p are in ulo..uhi, q is in qlo..qhi,
# and 0 <= p <= c <= 10^12. Modes: range (default), pad (the paise part of the bill is 0 to 9, so it needs
# a leading zero), edges (units, q and p at their ends).
import random
import sys

TOP = 10 ** 12
args = sys.stdin.readline().split()
seed, ulo, uhi, qlo, qhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
if mode == "edges":
    u, q = rng.choice([ulo, uhi]), rng.choice([qlo, qhi])
    p = rng.choice([0, TOP - u])
else:
    u, q = rng.randint(ulo, uhi), rng.randint(qlo, qhi)
    tries = 0
    while mode == "pad" and (u * q) % 100 >= 10 and tries < 10000:
        u, q = rng.randint(ulo, uhi), rng.randint(qlo, qhi)
        tries += 1
    p = rng.randint(0, TOP - u)
print(p, p + u, q)
