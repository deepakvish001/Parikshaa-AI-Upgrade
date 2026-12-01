# Args: seed mode. Prints one test (a single n).
# Modes: small (n in 1..1000), mid (n in 1..10^5), any (n in 1..2*10^6),
# big (n in 1.9*10^6..2*10^6: the O(n^2) loop is far too slow), top (n in 1999990..2*10^6).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
NMAX = 2 * 10 ** 6
ranges = {
    "small": (1, 1000),
    "mid": (1, 10 ** 5),
    "big": (19 * 10 ** 5, NMAX),
    "top": (NMAX - 10, NMAX),
}
lo, hi = ranges.get(mode, (1, NMAX))
print(rng.randint(lo, hi))
