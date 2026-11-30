# Args: seed lo hi. Prints an old score and a new score, each from lo to hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(rng.randint(lo, hi), rng.randint(lo, hi))
