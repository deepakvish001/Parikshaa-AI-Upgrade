# Args: seed hi [mode]. Prints "a b" with 1 <= a, b <= hi (1 <= hi <= 10^18).
# Modes: any (default) = both random; common = both are multiples of one random g, so the answer is big.
import random
import sys

args = sys.stdin.readline().split()
seed, hi = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "any"
rng = random.Random(seed)
if mode == "common":
    g = rng.randint(1, max(1, hi // 1000))
    a = g * rng.randint(1, hi // g)
    b = g * rng.randint(1, hi // g)
else:
    a = rng.randint(1, hi)
    b = rng.randint(1, hi)
print(a, b)
