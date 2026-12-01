# Args: seed n lo hi mode. Prints n, then n prices in lo..hi.
# mode 0: random. mode 1: falling (never rises). mode 2: rising (never falls).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, mode = (int(x) for x in args[:5])
rng = random.Random(seed)
vals = [rng.randint(lo, hi) for _ in range(n)]
if mode == 1:
    vals.sort(reverse=True)
elif mode == 2:
    vals.sort()
print(n)
print(" ".join(map(str, vals)))
