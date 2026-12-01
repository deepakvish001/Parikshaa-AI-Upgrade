# Args: seed lo hi (lo and hi odd). Prints one odd whole number n in lo..hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
rng = random.Random(seed)
print(2 * rng.randint((lo - 1) // 2, (hi - 1) // 2) + 1)
