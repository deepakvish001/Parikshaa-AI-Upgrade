# Args: seed n lo hi z. Prints n, then n whole numbers in lo..hi; about z percent of them are made 0.
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, z = (int(x) for x in args[:5])
rng = random.Random(seed)
vals = []
for _ in range(n):
    if lo <= 0 <= hi and rng.randint(1, 100) <= z:
        vals.append(0)
    else:
        vals.append(rng.randint(lo, hi))
print(n)
print(" ".join(map(str, vals)))
