# Args: seed blo bhi klo khi rlo rhi. Prints "b k r" with b in blo..bhi, k in klo..khi, r in rlo..rhi.
import random
import sys

args = sys.stdin.readline().split()
seed, blo, bhi, klo, khi, rlo, rhi = (int(x) for x in args[:7])
rng = random.Random(seed)
print(rng.randint(blo, bhi), rng.randint(klo, khi), rng.randint(rlo, rhi))
