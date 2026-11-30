# Args: seed lo hi. Prints one n, the size of the drill square, picked at random in lo..hi (1 <= lo <= hi <= 100).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
rng = random.Random(seed)
print(rng.randint(lo, hi))
