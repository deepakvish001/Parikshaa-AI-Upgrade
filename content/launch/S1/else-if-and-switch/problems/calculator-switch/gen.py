# Args: seed lo hi ops [mode]. Prints "a op b" with lo <= a, b <= hi and op picked from the letters of ops
# (for example +-*/% or just *). Modes: any (default); zero: b is 0; nonzero: b is not 0.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
ops = args[3]
mode = args[4] if len(args) > 4 else "any"
rng = random.Random(seed)
a = rng.randint(lo, hi)
op = rng.choice(ops)
if mode == "zero":
    b = 0
else:
    while True:
        b = rng.randint(lo, hi)
        if mode == "nonzero" and b == 0:
            continue
        break
print(a, op, b)
