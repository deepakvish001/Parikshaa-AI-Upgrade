# Args: seed rlo rhi clo chi. Prints one line "r c" with r in rlo..rhi and c in clo..chi.
import random
import sys

args = sys.stdin.readline().split()
seed, rlo, rhi, clo, chi = (int(x) for x in args[:5])
rng = random.Random(seed)
print(rng.randint(rlo, rhi), rng.randint(clo, chi))
