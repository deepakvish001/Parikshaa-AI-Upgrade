# Args: seed n lo hi. Prints n, then n daily results (profit or loss) in lo..hi.
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = (int(x) for x in args[:4])
rng = random.Random(seed)
print(n)
print(" ".join(str(rng.randint(lo, hi)) for _ in range(n)))
