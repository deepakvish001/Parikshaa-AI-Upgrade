# Args: seed lo hi [mode]. Prints one number m in lo..hi.
# Modes: range (default), half (m is a whole number of hours plus exactly 30 minutes),
# below (a whole number of hours plus 29 minutes). If no such m fits, it falls back to range.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
extra = {"half": 30, "below": 29}.get(mode)
m = rng.randint(lo, hi)
if extra is not None:
    klo, khi = -((extra - lo) // 60), (hi - extra) // 60
    if klo <= khi:
        m = rng.randint(klo, khi) * 60 + extra
print(m)
