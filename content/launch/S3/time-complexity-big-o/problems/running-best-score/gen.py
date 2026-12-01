# Args: seed n lo hi mode. Prints one test: n scores in lo..hi.
# Modes: random, inc (sorted increasing: the best changes often), dec (sorted decreasing: the best never changes),
# flat (every score equal to one random value).
# Keep the input under 1 MiB: n = 2 * 10^5 needs |lo|, |hi| ≤ 999; n = 8 * 10^4 can use ±10^9.
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "flat":
    a = [rng.randint(lo, hi)] * n
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "inc":
        a.sort()
    elif mode == "dec":
        a.sort(reverse=True)
print(n)
print(" ".join(map(str, a)))
