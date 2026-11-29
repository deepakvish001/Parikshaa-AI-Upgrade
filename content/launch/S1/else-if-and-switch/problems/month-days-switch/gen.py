# Args: seed ylo yhi [mode]. Prints "m y" with 1 <= m <= 12 and ylo <= y <= yhi.
# Modes: any (default); feb: m is 2; century: m is 2 and y is a multiple of 100 (if the range has one).
import random
import sys

args = sys.stdin.readline().split()
seed, ylo, yhi = (int(x) for x in args[:3])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
m = rng.randint(1, 12)
y = rng.randint(ylo, yhi)
if mode in ("feb", "century"):
    m = 2
centuries = [c for c in range(100, yhi + 1, 100) if c >= ylo]
if mode == "century" and centuries:
    y = rng.choice(centuries)
print(m, y)
