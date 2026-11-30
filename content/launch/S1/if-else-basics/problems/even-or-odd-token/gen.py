# Args: seed lo hi [mode]. Prints one whole number n with lo <= n <= hi.
# Modes: range (default), even (n is even), odd (n is odd).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    n = rng.randint(lo, hi)
    if mode == "even" and n % 2 != 0:
        continue
    if mode == "odd" and n % 2 == 0:
        continue
    break
print(n)
