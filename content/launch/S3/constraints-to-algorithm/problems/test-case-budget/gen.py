# Args: seed t mode. Prints one test.
# Modes:
#   small   - n in 1..20 (tiny totals, always YES)
#   mid     - n in 1000..10000 (totals near 10^8: YES and NO both happen)
#   low     - n in 1..100 (total at most 10^8: always YES)
#   random  - n anywhere in 1..10^5
#   big     - n in 46341..10^5 (n * n passes a 32-bit int)
#   near    - n in 2000..3000 (each n * n is small, but many of them add up past 10^8)
#   max     - every n is 10^5 (the largest total, 10^14 when t = 10^4)
#   hundred - every n is 100 (t = 10^4 gives exactly 10^8)
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
ranges = {"small": (1, 20), "mid": (1000, 10000), "low": (1, 100), "random": (1, 10 ** 5),
          "big": (46341, 10 ** 5), "near": (2000, 3000), "max": (10 ** 5, 10 ** 5), "hundred": (100, 100)}
lo, hi = ranges[mode]
print(t)
print(" ".join(str(rng.randint(lo, hi)) for _ in range(t)))
