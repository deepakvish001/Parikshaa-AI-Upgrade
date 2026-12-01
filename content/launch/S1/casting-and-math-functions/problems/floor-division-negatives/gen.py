# Args: seed alo ahi blo bhi [mode]. Prints "a b" with a in alo..ahi and b in blo..bhi.
# Modes: range (default, any a), neg (a negative and, when b > 1, not a multiple of b),
# mult (a is minus a whole number of b's, an exact negative multiple, or 0 if none fits).
import random
import sys

args = sys.stdin.readline().split()
seed, alo, ahi, blo, bhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
b = rng.randint(blo, bhi)
if mode == "neg":
    a = rng.randint(alo, min(ahi, -1))
    if b > 1 and a % b == 0:
        a = a + 1 if a + 1 <= -1 else a - 1
elif mode == "mult":
    kmax = -alo // b
    a = -rng.randint(1, kmax) * b if kmax >= 1 else 0
else:
    a = rng.randint(alo, ahi)
print(a, b)
