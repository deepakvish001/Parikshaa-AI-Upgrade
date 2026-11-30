# Args: seed lo hi [mode]. Prints one whole number n with lo <= n <= hi (and 0 <= n <= 10^18).
# Modes: any (default), zeros (many of its digits are 0, often at the end), len (a random number of digits).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
if mode == "zeros":
    n = -1
    while not lo <= n <= hi:
        k = rng.randint(len(str(lo)), len(str(hi)))
        digits = [rng.choice("0000123456789") for _ in range(k)]
        digits[0] = rng.choice("123456789")
        n = int("".join(digits))
elif mode == "len":
    n = -1
    while not lo <= n <= hi:
        k = rng.randint(len(str(lo)), len(str(hi)))
        n = rng.randint(10 ** (k - 1), 10 ** k - 1) if k > 1 else rng.randint(0, 9)
else:
    n = rng.randint(lo, hi)
print(n)
