# Args: seed mlo mhi ylo yhi slo shi [mode]. Prints "m y s" with m in mlo..mhi, y in ylo..yhi, s in slo..shi.
# Modes: range (default), yes (an ELIGIBLE input), no (a NOT ELIGIBLE input), edges (each value at its lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, mlo, mhi, ylo, yhi, slo, shi = (int(x) for x in args[:7])
mode = args[7] if len(args) > 7 else "range"
rng = random.Random(seed)


def eligible(m, y, s):
    return (m >= 85 and y <= 250000) or (s == 1 and m >= 60)


while True:
    if mode == "edges":
        m, y, s = rng.choice([mlo, mhi]), rng.choice([ylo, yhi]), rng.choice([slo, shi])
    else:
        m, y, s = rng.randint(mlo, mhi), rng.randint(ylo, yhi), rng.randint(slo, shi)
        if mode == "yes" and not eligible(m, y, s):
            continue
        if mode == "no" and eligible(m, y, s):
            continue
    break
print(m, y, s)
