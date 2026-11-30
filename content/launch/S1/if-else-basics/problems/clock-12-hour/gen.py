# Args: seed hlo hhi mlo mhi [mode]. Prints "h m" with h in hlo..hhi and m in mlo..mhi.
# Modes: range (default), edges (h is hlo or hhi, m is mlo or mhi).
import random
import sys

args = sys.stdin.readline().split()
seed, hlo, hhi, mlo, mhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
if mode == "edges":
    h, m = rng.choice([hlo, hhi]), rng.choice([mlo, mhi])
else:
    h, m = rng.randint(hlo, hhi), rng.randint(mlo, mhi)
print(h, m)
