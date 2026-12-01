# Args: seed lo hi. Prints one test: one integer n, chosen at random in lo..hi (1 <= lo <= hi <= 900).
import random
import sys

seed, lo, hi = map(int, sys.stdin.readline().split()[:3])
rng = random.Random(seed)
print(rng.randint(lo, hi))
