# Args: seed lo hi. Prints one whole number n with lo <= n <= hi (and 0 <= n <= 10^6).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(rng.randint(lo, hi))
