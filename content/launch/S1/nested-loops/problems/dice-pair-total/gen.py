# Args: seed alo ahi blo bhi. Prints one line "a b s" with alo <= a <= ahi, blo <= b <= bhi
# and a target s from 1 to min(2000, a + b + 1), so totals that cannot be made show up too.
import random
import sys

args = sys.stdin.readline().split()
seed, alo, ahi, blo, bhi = (int(x) for x in args[:5])
rng = random.Random(seed)
a = rng.randint(alo, ahi)
b = rng.randint(blo, bhi)
s = rng.randint(1, min(2000, a + b + 1))
print(a, b, s)
