# Args: seed rlo rhi blo bhi. Prints runs with rlo <= runs <= rhi and balls with blo <= balls <= bhi.
import random
import sys

args = sys.stdin.readline().split()
seed, rlo, rhi, blo, bhi = (int(x) for x in args[:5])
rng = random.Random(seed)
print(rng.randint(rlo, rhi), rng.randint(blo, bhi))
