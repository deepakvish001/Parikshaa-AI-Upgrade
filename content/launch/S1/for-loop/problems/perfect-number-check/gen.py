# Args: seed lo hi mode. mode 0: a random whole number n with lo <= n <= hi.
# mode 1: a random perfect number in lo..hi (the range must hold at least one).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, mode = (int(x) for x in args[:4])
rng = random.Random(seed)
perfect = [6, 28, 496, 8128, 33550336, 8589869056, 137438691328]
if mode == 1:
    print(rng.choice([p for p in perfect if lo <= p <= hi]))
else:
    print(rng.randint(lo, hi))
