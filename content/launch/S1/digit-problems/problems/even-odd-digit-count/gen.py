# Args: seed digits [kind]. Prints one whole number n with 0 <= n <= 10^18 and exactly `digits` digits (1..18).
# kind = 0 (default): any digits; kind = 1: only even digits (0, 2, 4, 6, 8); kind = 2: only odd digits.
# The first digit is never 0, except that digits = 1 with kind 0 or 1 may give 0 itself.
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
rng = random.Random(seed)
d = int(args[1])
kind = int(args[2]) if len(args) > 2 else 0
pool = {0: "0123456789", 1: "02468", 2: "13579"}[kind]
first = pool if d == 1 else pool.replace("0", "")
s = rng.choice(first) + "".join(rng.choice(pool) for _ in range(d - 1))
print(s)
