# Args: seed n mode. Prints one test: "n", then n prices on 1 line.
# Modes:
#   small   - prices 1..9, so equal prices and ties are common (the brute checks these)
#   random  - prices anywhere in 1..10^9
#   falling - prices never go up: no trade has a profit, the answer is 0 0 0
#   ties    - prices from 1..5 only, many equal cheapest days and equal best profits
#   rising  - prices mostly go up, with small dips
#   late    - the cheapest price comes late; a big price comes early (max before min)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = 10**9
if mode == "small":
    a = [rng.randint(1, 9) for _ in range(n)]
elif mode == "falling":
    a = sorted((rng.randint(1, V) for _ in range(n)), reverse=True)
elif mode == "ties":
    a = [rng.randint(1, 5) for _ in range(n)]
elif mode == "rising":
    x = rng.randint(1, 1000)
    a = []
    for _ in range(n):
        x = max(1, min(V, x + rng.randint(-3000, 10000)))
        a.append(x)
elif mode == "late":
    a = [rng.randint(V // 2, V) for _ in range(n)]
    a[0] = V
    a[rng.randrange(n // 2, n)] = 1
else:
    a = [rng.randint(1, V) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
