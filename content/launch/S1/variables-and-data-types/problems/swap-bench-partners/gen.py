# Args: seed lo hi. Prints two different roll numbers, each from lo to hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
a = rng.randint(lo, hi)
b = rng.randint(lo, hi)
while b == a:
    b = rng.randint(lo, hi)
print(a, b)
