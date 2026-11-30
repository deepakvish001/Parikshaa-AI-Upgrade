# Args: seed clo chi plo phi slo shi. Prints "c p s" with c in clo..chi, p in plo..phi, s in slo..shi.
import random
import sys

args = sys.stdin.readline().split()
seed, clo, chi, plo, phi, slo, shi = (int(x) for x in args[:7])
rng = random.Random(seed)
print(rng.randint(clo, chi), rng.randint(plo, phi), rng.randint(slo, shi))
