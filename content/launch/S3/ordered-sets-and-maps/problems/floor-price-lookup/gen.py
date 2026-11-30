# Args: seed n q mode. Prints one test: n prices, then q budgets, all 1..10^9.
# Modes:
#   random - prices and budgets anywhere in 1..10^9
#   small  - prices and budgets in 1..60, many repeats and many exact hits
#   dup    - only 3 different prices, each many times
#   below  - most budgets are below the cheapest price (NONE; floor() is null)
#   exact  - every budget equals a price or a price minus 1
#   big    - prices and budgets near 10^9
#   gaps   - prices are multiples of 10^6, budgets fall in the gaps (floor and ceiling differ)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**9
if mode == "small":
    a = [rng.randint(1, 60) for _ in range(n)]
    b = [rng.randint(1, 65) for _ in range(q)]
elif mode == "dup":
    kinds = rng.sample(range(1, M + 1), 3)
    a = [rng.choice(kinds) for _ in range(n)]
    b = [rng.randint(1, M) for _ in range(q)]
elif mode == "below":
    a = [rng.randint(M // 2, M) for _ in range(n)]
    low = min(a)
    b = [rng.randint(1, low - 1) if rng.random() < 0.8 else rng.randint(low, M) for _ in range(q)]
elif mode == "exact":
    a = [rng.randint(2, M) for _ in range(n)]
    b = [rng.choice(a) - rng.randint(0, 1) for _ in range(q)]
elif mode == "big":
    a = [rng.randint(M - 1000, M) for _ in range(n)]
    b = [rng.randint(M - 1100, M) for _ in range(q)]
elif mode == "gaps":
    a = [rng.randint(1, 1000) * 10**6 for _ in range(n)]
    b = [rng.randint(1, 1000) * 10**6 - rng.randint(1, 999999) for _ in range(q)]
else:
    a = [rng.randint(1, M) for _ in range(n)]
    b = [rng.randint(1, M) for _ in range(q)]
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
