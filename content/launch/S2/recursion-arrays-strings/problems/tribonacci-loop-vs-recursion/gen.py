# Args: seed t lo hi. Prints one test: t, then t values of n chosen at random in lo..hi, one per line.
# Choose t and hi so that t * hi <= 10^6 (the limit on the sum of n).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    lines.append(str(rng.randint(lo, hi)))
print("\n".join(lines))
