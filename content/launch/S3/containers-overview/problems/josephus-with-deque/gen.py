# Args: seed n k. Prints one test: the line "n k".
# n = 0 picks a random n in 2..60 (small, for the brute force); k = 0 picks a random k in 1..10.
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
if n == 0:
    n = rng.randint(2, 60)
if k == 0:
    k = rng.randint(1, 10)
print(n, k)
