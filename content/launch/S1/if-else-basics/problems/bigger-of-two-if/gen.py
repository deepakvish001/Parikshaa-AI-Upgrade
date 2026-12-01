# Args: seed lo hi [mode]. Prints "a b" with lo <= a, b <= hi.
# Modes: range (default), afirst (a > b), bfirst (b > a), equal (a == b), edges (each of a, b is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        a, b = rng.choice([lo, hi]), rng.choice([lo, hi])
    else:
        a, b = rng.randint(lo, hi), rng.randint(lo, hi)
    if mode == "equal":
        b = a
    if mode == "afirst" and not a > b:
        continue
    if mode == "bfirst" and not b > a:
        continue
    break
print(a, b)
