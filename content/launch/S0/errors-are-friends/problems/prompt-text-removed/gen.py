# Args: seed low high. Prints one age between low and high.
import random
import sys

args = sys.stdin.readline().split()
seed, low, high = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(rng.randint(low, high))
