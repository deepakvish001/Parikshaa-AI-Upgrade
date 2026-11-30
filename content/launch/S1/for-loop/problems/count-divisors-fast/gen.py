# Args: seed lo hi. Prints one whole number n (the bulbs on the wall) with lo <= n <= hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
rng = random.Random(seed)
print(rng.randint(lo, hi))
