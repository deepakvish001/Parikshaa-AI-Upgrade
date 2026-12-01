# Args: seed nlo nhi klo khi. Prints one line "n k" with nlo <= n <= nhi and klo <= k <= khi.
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, klo, khi = (int(x) for x in args[:5])
rng = random.Random(seed)
print(rng.randint(nlo, nhi), rng.randint(klo, khi))
