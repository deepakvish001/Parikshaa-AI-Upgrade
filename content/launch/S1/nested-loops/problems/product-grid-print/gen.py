# Args: seed nlo nhi mlo mhi. Prints one line "n m" with nlo <= n <= nhi and mlo <= m <= mhi.
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, mlo, mhi = (int(x) for x in args[:5])
rng = random.Random(seed)
print(rng.randint(nlo, nhi), rng.randint(mlo, mhi))
