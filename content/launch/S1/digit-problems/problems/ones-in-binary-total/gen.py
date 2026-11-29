# Args: seed lo hi [mode]. Prints one whole number n with lo <= n <= hi (1 <= lo <= hi <= 10^6).
# Modes: any (default), pow (n is a power of 2 in the range, when there is one), allones (n is 2^k - 1, all ones in binary).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
n = rng.randint(lo, hi)
if mode in ("pow", "allones"):
    cands = []
    p = 1
    while p <= 2 * hi + 2:
        v = p if mode == "pow" else p - 1
        if lo <= v <= hi:
            cands.append(v)
        p = p * 2
    if cands:
        n = rng.choice(cands)
print(n)
