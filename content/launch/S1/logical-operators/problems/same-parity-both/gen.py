# Args: seed lo hi [mode]. Prints "a b", both in lo..hi.
# Modes: range (default), same (same parity), diff (different parity), oddneg (both odd, both negative, when possible).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    a, b = rng.randint(lo, hi), rng.randint(lo, hi)
    if mode == "same" and (a - b) % 2 != 0:
        continue
    if mode == "diff" and (a - b) % 2 == 0:
        continue
    if mode == "oddneg" and not (a < 0 and b < 0 and a % 2 != 0 and b % 2 != 0):
        continue
    break
print(a, b)
