# Args: seed n mode. Prints one test.
# Modes:
#   small  - prices 0..12, T picked from the prices (brute can check it)
#   random - prices anywhere in 0..1000, T is the sum of 3 random prices
#   dense  - prices 0..15, so many hampers share a total (repeated prices, big answer)
#   twins  - only 4 different prices, many repeats: an item used twice gives a false hamper
#   high   - prices 700..1000 and T near 3000: need = T - a_j - a_k goes past 1000
#   zero   - every price 0 and T = 0: every 3 items make a hamper (the largest answer)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "small":
    a = [rng.randint(0, 12) for _ in range(n)]
elif mode == "dense":
    a = [rng.randint(0, 15) for _ in range(n)]
elif mode == "twins":
    choices = rng.sample(range(0, 1001), 4)
    a = [rng.choice(choices) for _ in range(n)]
elif mode == "high":
    a = [rng.randint(700, 1000) for _ in range(n)]
elif mode == "zero":
    a = [0] * n
else:
    a = [rng.randint(0, 1000) for _ in range(n)]

if mode == "zero":
    t = 0
elif mode == "high":
    t = rng.randint(2700, 3000)
else:
    i, j, k = rng.sample(range(n), 3)
    t = a[i] + a[j] + a[k]
    if rng.random() < 0.2:
        t = rng.randint(0, min(3000, 3 * max(a) + 2))
print(n, t)
print(" ".join(map(str, a)))
