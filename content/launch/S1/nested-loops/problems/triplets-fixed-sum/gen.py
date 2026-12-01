# Args: seed nlo nhi mode. Prints n (nlo <= n <= nhi) and s (3 <= s <= 900).
# mode 0: s is any number from 3 to 900; mode 1: s is at most 3n, so an answer is likely.
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, mode = (int(x) for x in args[:4])
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
if mode == 0:
    s = rng.randint(3, 900)
else:
    s = rng.randint(3, max(3, min(900, 3 * n)))
print(n, s)
