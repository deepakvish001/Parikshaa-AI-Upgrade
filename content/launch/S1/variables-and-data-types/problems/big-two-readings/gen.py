# Args: seed low high. Prints 2 readings start <= end, both in [low, high].
import random
import sys

args = sys.stdin.readline().split()
seed, low, high = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
a = rng.randint(low, high)
b = rng.randint(low, high)
print(min(a, b), max(a, b))
