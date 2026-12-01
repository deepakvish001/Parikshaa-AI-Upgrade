# Args: seed hi [mode]. Prints one whole number n with 0 <= n <= hi (hi <= 10^18).
# Modes: any (default); heavy = mostly 9s and 8s, so the digit sum is big and 3 rounds can happen.
import random
import sys

args = sys.stdin.readline().split()
seed, hi = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "any"
rng = random.Random(seed)
if mode == "heavy":
    length = len(str(hi)) - (1 if hi == 10 ** (len(str(hi)) - 1) else 0)
    n = int("".join(rng.choice("6899999") for _ in range(length)))
    n = min(n, hi)
else:
    n = rng.randint(0, hi)
print(n)
