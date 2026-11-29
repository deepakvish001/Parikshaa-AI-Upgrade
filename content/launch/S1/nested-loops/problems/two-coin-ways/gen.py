# Args: seed alo ahi xlo xhi ylo yhi. Prints one line "a x y" with each value in its range.
import random
import sys

args = sys.stdin.readline().split()
seed, alo, ahi, xlo, xhi, ylo, yhi = (int(v) for v in args[:7])
rng = random.Random(seed)
print(rng.randint(alo, ahi), rng.randint(xlo, xhi), rng.randint(ylo, yhi))
