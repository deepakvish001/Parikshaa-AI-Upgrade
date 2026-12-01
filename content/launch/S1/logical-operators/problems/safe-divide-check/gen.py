# Args: seed lo hi [mode]. Prints "a b", both in lo..hi.
# Modes: range (default), yes (b != 0 and b divides a), no (b != 0 and b does not divide a), zero (b = 0).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    if mode == "zero":
        a, b = rng.randint(lo, hi), 0
    elif mode == "yes":
        b = rng.randint(lo, hi)
        if b == 0:
            continue
        top = max(abs(lo), abs(hi)) // abs(b)
        a = b * rng.randint(-top, top)
        if not lo <= a <= hi:
            continue
    else:
        a, b = rng.randint(lo, hi), rng.randint(lo, hi)
        if mode == "no" and (b == 0 or a % b == 0):
            continue
    break
print(a, b)
