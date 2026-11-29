# Args: seed n lo hi rlo rhi [mode]. Prints one test: n readings from rlo to rhi, allowed range lo..hi.
# Modes: random (default), outside (every reading is below lo or above hi, when such values exist in rlo..rhi).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, rlo, rhi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
a = []
for _ in range(n):
    if mode == "outside":
        below = rlo <= lo - 1
        above = hi + 1 <= rhi
        if below and (not above or rng.random() < 0.5):
            a.append(rng.randint(rlo, lo - 1))
        else:
            a.append(rng.randint(hi + 1, rhi))
    else:
        a.append(rng.randint(rlo, rhi))
print(n, lo, hi)
print(" ".join(map(str, a)))
