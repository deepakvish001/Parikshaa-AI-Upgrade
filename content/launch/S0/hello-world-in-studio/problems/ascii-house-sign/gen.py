# Args: seed lo hi. Prints one house number h with lo <= h <= hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(rng.randint(lo, hi))
