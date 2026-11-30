# Args: seed lo hi. Prints one test: a single n chosen at random in lo..hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(rng.randint(lo, hi))
