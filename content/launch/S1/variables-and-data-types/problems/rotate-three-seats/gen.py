# Args: seed lo hi. Prints 3 different badge numbers, each from lo to hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(*rng.sample(range(lo, hi + 1), 3))
