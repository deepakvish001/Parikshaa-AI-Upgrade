# Args: seed t lo hi. Prints t, then t heights n (lo..hi), one per line.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = (int(x) for x in args[:4])
rng = random.Random(seed)
print(t)
for _ in range(t):
    print(rng.randint(lo, hi))
