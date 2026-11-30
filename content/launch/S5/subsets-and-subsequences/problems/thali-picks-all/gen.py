# Args: seed n lo hi [mode]. Prints one test: n prices in lo..hi and a budget B.
# Modes for B: random (default, 0..sum), zero (B = 0), full (B = sum, every thali fits),
#              half (B = sum // 2), exact (B = the total of a random non-empty thali),
#              same (every price is the same value, B random).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "same":
    v = rng.randint(lo, hi)
    prices = [v] * n
else:
    prices = [rng.randint(lo, hi) for _ in range(n)]
s = sum(prices)
if mode == "zero":
    budget = 0
elif mode == "full":
    budget = s
elif mode == "half":
    budget = s // 2
elif mode == "exact":
    pick = [p for p in prices if rng.random() < 0.5] or [prices[0]]
    budget = sum(pick)
else:
    budget = rng.randint(0, s)
assert 1 <= n <= 12 and 0 <= budget <= 12000
print(n, budget)
print(" ".join(map(str, prices)))
