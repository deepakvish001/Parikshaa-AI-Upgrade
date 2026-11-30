# Args: seed lo hi. Prints one amount a chosen at random from lo..hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
rng = random.Random(seed)
print(rng.randint(lo, hi))
