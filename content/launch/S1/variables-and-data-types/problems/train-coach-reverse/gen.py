# Args: seed low high. Prints 4 coach numbers, each in [low, high].
import random
import sys

args = sys.stdin.readline().split()
seed, low, high = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(*[rng.randint(low, high) for _ in range(4)])
