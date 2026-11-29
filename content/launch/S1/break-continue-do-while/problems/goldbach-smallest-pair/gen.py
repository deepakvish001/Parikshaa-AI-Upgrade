# Args: seed lo hi. Prints one even whole number n (the saplings) with lo <= n <= hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
rng = random.Random(seed)
print(2 * rng.randint((lo + 1) // 2, hi // 2))
