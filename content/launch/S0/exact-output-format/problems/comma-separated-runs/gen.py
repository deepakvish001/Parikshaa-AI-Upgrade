# Args: seed lo hi. Prints one line with 4 scores in lo..hi, separated by single spaces.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(" ".join(str(rng.randint(lo, hi)) for _ in range(4)))
