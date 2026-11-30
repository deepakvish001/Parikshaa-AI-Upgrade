# Args: seed n [mode]. Prints n (1 <= n <= 50000) and then n whole numbers from -10^9 to 10^9 on one line.
# Modes: any (default, the full range), small (values -20..20), pos (all values 1..10^9),
# big (all values above 10^6), down (the values sorted from big to small, so the minimum changes every time).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "any"
rng = random.Random(seed)
lo, hi = -10 ** 9, 10 ** 9
if mode == "small":
    lo, hi = -20, 20
elif mode == "pos":
    lo = 1
elif mode == "big":
    lo = 10 ** 6 + 1
values = [rng.randint(lo, hi) for _ in range(n)]
if mode == "down":
    values.sort(reverse=True)
print(n)
print(" ".join(map(str, values)))
