# Args: seed lo hi. Prints one wall radius r with lo <= r <= hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
rng = random.Random(seed)
print(rng.randint(lo, hi))
