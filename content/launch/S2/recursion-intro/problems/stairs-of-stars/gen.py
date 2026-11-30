# Args: seed lo hi. Prints one test: a random n in lo..hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = map(int, args[:3])
rng = random.Random(seed)
print(rng.randint(lo, hi))
