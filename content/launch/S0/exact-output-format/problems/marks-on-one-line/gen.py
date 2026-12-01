# Args: seed lo hi. Prints 3 marks in lo..hi, one per line.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
for _ in range(3):
    print(rng.randint(lo, hi))
