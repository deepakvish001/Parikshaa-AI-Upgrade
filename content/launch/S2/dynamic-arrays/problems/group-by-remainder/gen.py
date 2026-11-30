# Args: seed n k lo hi [mode]. Prints one test: "n k", then n jersey numbers in lo..hi.
# Modes: random (default), few (every value has one of at most 2 remainders, so most lists are empty).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "few":
    rems = [rng.randint(0, k - 1) for _ in range(2)]
    a = []
    for _ in range(n):
        r = rng.choice(rems)
        x = rng.randint(lo, hi)
        x = x - x % k + r
        if x > hi:
            x -= k
        if x < lo:
            x += k
        a.append(x)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
