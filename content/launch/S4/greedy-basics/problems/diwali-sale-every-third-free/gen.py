# Args: seed n maxv mode. Prints one test: n, then the n prices.
# Size note: the statement allows n up to 2 * 10^5 and prices up to 10^9, but 2 * 10^5 prices of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 999 (at most
# 4 bytes per price, about 800 KB), and the tests with prices up to 10^9 use n up to 7 * 10^4.
# Modes:
#   random - prices uniform in 1..maxv, in a random order
#   up     - random prices sorted cheapest first (the order a careless bill would use)
#   down   - random prices sorted dearest first
#   equal  - every price is maxv (ties everywhere)
#   few    - prices from only 3 values, so many ties
#   pairs  - a cheap item and 2 dear items alternate in the input: c d d c d d ... (input-order
#            bills look good, but a sorted cut frees more)
#   cheap  - many items at price 1 and a few dear ones: freeing the dear group's cheapest matters
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "up":
    p = sorted(rng.randint(1, maxv) for _ in range(n))
elif mode == "down":
    p = sorted((rng.randint(1, maxv) for _ in range(n)), reverse=True)
elif mode == "equal":
    p = [maxv] * n
elif mode == "few":
    vals = [rng.randint(1, maxv) for _ in range(3)]
    p = [rng.choice(vals) for _ in range(n)]
elif mode == "pairs":
    p = []
    while len(p) < n:
        p.append(rng.randint(1, max(1, maxv // 10)))
        p.append(rng.randint(maxv // 2, maxv))
        p.append(rng.randint(maxv // 2, maxv))
    p = p[:n]
elif mode == "cheap":
    p = [1] * n
    for _ in range(max(1, n // 10)):
        p[rng.randrange(n)] = rng.randint(1, maxv)
else:
    p = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, p)))
