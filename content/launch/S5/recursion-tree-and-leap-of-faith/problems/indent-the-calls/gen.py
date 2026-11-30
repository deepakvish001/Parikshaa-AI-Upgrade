# Args: seed t lo hi. Prints one test: t values of n in lo..hi (t is 1..3).
# The values are drawn so that one test does not repeat the same n twice in a row.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
rng = random.Random(seed)
assert 1 <= t <= 3 and 0 <= lo <= hi <= 16

values = []
for _ in range(t):
    n = rng.randint(lo, hi)
    while values and n == values[-1] and lo < hi:
        n = rng.randint(lo, hi)
    values.append(n)
print("\n".join([str(t)] + [str(n) for n in values]))
