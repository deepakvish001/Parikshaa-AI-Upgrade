# Args: seed slo shi klo khi. Prints the toffees s (in slo..shi) and the children k (in klo..khi).
import random
import sys

args = sys.stdin.readline().split()
seed, slo, shi, klo, khi = (int(x) for x in args[:5])
rng = random.Random(seed)
s = rng.randint(slo, shi)
k = rng.randint(klo, khi)
print(s, k)
