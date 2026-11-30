# Args: seed t lo hi. Prints one test: t, then t orders between lo and hi.
import random
import sys

seed, t, lo, hi = map(int, sys.stdin.readline().split()[:4])
rng = random.Random(seed)
print(t)
print(" ".join(str(rng.randint(lo, hi)) for _ in range(t)))
