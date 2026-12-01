# Args: seed alo ahi dlo dhi clo chi. Prints one line "a d c" with each value in its range.
import random
import sys

args = sys.stdin.readline().split()
seed, alo, ahi, dlo, dhi, clo, chi = (int(x) for x in args[:7])
rng = random.Random(seed)
print(rng.randint(alo, ahi), rng.randint(dlo, dhi), rng.randint(clo, chi))
