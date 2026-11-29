# Args: seed wlo whi slo shi. Prints "W H s" with W and H in wlo..whi and s in slo..shi.
import random
import sys

args = sys.stdin.readline().split()
seed, wlo, whi, slo, shi = (int(x) for x in args[:5])
rng = random.Random(seed)
print(rng.randint(wlo, whi), rng.randint(wlo, whi), rng.randint(slo, shi))
