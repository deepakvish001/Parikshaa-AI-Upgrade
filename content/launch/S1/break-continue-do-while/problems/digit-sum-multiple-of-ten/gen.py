# Args: seed lo hi. Prints one whole number n (the first token of the day) with lo <= n <= hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
rng = random.Random(seed)
print(rng.randint(lo, hi))
