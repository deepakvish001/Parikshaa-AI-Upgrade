# Args: seed lo hi [mode]. Prints one 4-digit token n in lo..hi.
# Modes: range (default, any n in lo..hi), zeros (each of the last 3 digits is 0 half of the time).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
n = rng.randint(lo, hi)
if mode == "zeros":
    digits = [n // 1000] + [0 if rng.random() < 0.5 else rng.randint(1, 9) for _ in range(3)]
    n = digits[0] * 1000 + digits[1] * 100 + digits[2] * 10 + digits[3]
    n = max(lo, min(hi, n))
print(n)
