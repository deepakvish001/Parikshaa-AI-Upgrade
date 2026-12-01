# Args: seed alo ahi blo bhi. Prints one line "a b" with alo <= a <= ahi and blo <= b <= bhi.
import random
import sys

args = sys.stdin.readline().split()
seed, alo, ahi, blo, bhi = (int(x) for x in args[:5])
rng = random.Random(seed)
print(rng.randint(alo, ahi), rng.randint(blo, bhi))
