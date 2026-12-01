# Args: seed hlo hhi mlo mhi [mode]. Prints "h m" with h in hlo..hhi and m in mlo..mhi.
# Modes: range (default), edges (h and m at their ends), half (m is odd, so the answer ends in .5),
# whole (m is even, so the answer ends in .0), wide (the plain difference is more than 180 degrees).
import random
import sys

args = sys.stdin.readline().split()
seed, hlo, hhi, mlo, mhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
h = rng.randint(hlo, hhi)
m = rng.randint(mlo, mhi)
if mode == "edges":
    h = rng.choice([hlo, hhi])
    m = rng.choice([mlo, mhi])
elif mode == "half" and m % 2 == 0:
    m = m + 1 if m + 1 <= mhi else m - 1
elif mode == "whole" and m % 2 == 1:
    m = m - 1 if m - 1 >= mlo else m + 1
elif mode == "wide":
    for _ in range(1000):
        if abs(60 * (h % 12) - 11 * m) > 360:
            break
        h = rng.randint(hlo, hhi)
        m = rng.randint(mlo, mhi)
print(h, m)
