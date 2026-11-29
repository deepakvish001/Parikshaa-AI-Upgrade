# Args: seed lo hi [mode]. Prints one 2-digit route number n in lo..hi.
# Modes: range (default, any n in lo..hi), round (a multiple of 10 in lo..hi, so the answer loses a digit).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "round":
    n = rng.randint((lo + 9) // 10, hi // 10) * 10
else:
    n = rng.randint(lo, hi)
print(n)
