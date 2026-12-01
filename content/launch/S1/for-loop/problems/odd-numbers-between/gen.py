# Args: seed lo hi [mode]. Prints "a b" with lo <= a <= b <= hi.
# Modes: range (default), full (a = lo, b = hi), evena (a is even), oddb (b is odd), same (a = b).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    if mode == "full":
        a, b = lo, hi
    elif mode == "same":
        a = rng.randint(lo, hi)
        b = a
    else:
        a, b = sorted((rng.randint(lo, hi), rng.randint(lo, hi)))
    if mode == "evena" and a % 2 == 1:
        continue
    if mode == "oddb" and b % 2 == 0:
        continue
    break
print(a, b)
