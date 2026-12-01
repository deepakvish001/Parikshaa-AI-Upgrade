# Args: seed lo hi [mode]. Prints one number m in lo..hi.
# Modes: range (default), exact (m - 60 is a whole number of hours, at least 1), over1 (m - 60 is a
# whole number of hours plus 1 minute), edges (m is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        m = rng.choice([lo, hi])
    else:
        m = rng.randint(lo, hi)
        if mode == "exact":
            m = 60 + max(1, (m - 60) // 60) * 60
        elif mode == "over1":
            m = 60 + max(0, (m - 60) // 60) * 60 + 1
    if lo <= m <= hi:
        break
print(m)
