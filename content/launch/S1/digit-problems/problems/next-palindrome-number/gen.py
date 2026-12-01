# Args: seed lo hi [mode]. Prints one whole number n with lo <= n <= hi (0 <= lo <= hi <= 10^6).
# Modes: any (default), pal (n is itself a palindrome, made from a random first half), nines (n is 9, 99, ..., near hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
n = rng.randint(lo, hi)
if mode == "pal":
    for _ in range(1000):
        s = str(rng.randint(lo, hi))
        h = s[: (len(s) + 1) // 2]
        p = int(h + h[: len(s) // 2][::-1])
        if lo <= p <= hi:
            n = p
            break
elif mode == "nines":
    n = 9
    while n * 10 + 9 <= hi:
        n = n * 10 + 9
print(n)
