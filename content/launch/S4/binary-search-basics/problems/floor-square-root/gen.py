# Args: seed q maxv mode. Prints one test: "q", then q lines with 1 number x each, 0 <= x <= maxv <= 10^18.
# Size: a value up to 10^18 takes at most 20 bytes with its newline, so q = 4 * 10^4 is at most 800 KB.
# Modes:
#   random  - x uniform in 0..maxv
#   squares - x = r * r exactly (r up to the square root of maxv)
#   near    - x is r * r - 1, r * r or r * r + 1 for a random r: the answer changes right there
#   below   - x = r * r - 1 for large r (10^8..10^9): a double rounds it up to r * r, so sqrt() says r
#   digits  - x has a random number of digits (1..19), so small and huge values are mixed
#   top     - x in maxv - 10^6 .. maxv, the largest values allowed
import math
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
rmax = math.isqrt(maxv)


def one():
    if mode == "squares":
        r = rng.randint(0, rmax)
        return r * r
    if mode == "near":
        r = rng.randint(1, rmax)
        return min(maxv, r * r + rng.choice([-1, 0, 1]))
    if mode == "below":
        lo = min(10**8, rmax)
        r = rng.randint(lo, rmax)
        return r * r - 1
    if mode == "digits":
        d = rng.randint(1, len(str(maxv)))
        return min(maxv, rng.randint(10 ** (d - 1) if d > 1 else 0, 10 ** d - 1))
    if mode == "top":
        return rng.randint(max(0, maxv - 10**6), maxv)
    return rng.randint(0, maxv)


xs = [one() for _ in range(q)]
print(q)
print("\n".join(map(str, xs)))
