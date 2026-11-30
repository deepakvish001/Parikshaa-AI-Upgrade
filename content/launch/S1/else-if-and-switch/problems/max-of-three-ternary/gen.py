# Args: seed lo hi [mode]. Prints "a b c" with lo <= a, b, c <= hi.
# Modes: any (default); clast: a > b and c is the largest (the flat-chain trap); neg: all 3 are below 0 (needs lo < 0).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
while True:
    a, b, c = rng.randint(lo, hi), rng.randint(lo, hi), rng.randint(lo, hi)
    if mode == "clast" and not (a > b and c > a):
        continue
    if mode == "neg" and not (a < 0 and b < 0 and c < 0):
        continue
    break
print(a, b, c)
