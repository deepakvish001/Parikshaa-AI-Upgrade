# Args: seed n q maxv mode qmode. Prints one test: "n q", the n prices (non-decreasing), then the q budgets.
# Size note: the statement allows n, q up to 5 * 10^4 and values up to 10^9, but 10^5 values of 11 bytes would pass
# the 900 KB test cap. So the tests with n = q = 5 * 10^4 use maxv <= 10^6 (at most 8 bytes per value), and the
# tests with values up to 10^9 use n = q <= 3 * 10^4.
# Modes (the prices):
#   random - n prices uniform in 1..maxv, sorted
#   flat   - only a few different prices, in long runs of equal days
#   same   - every price is maxv
#   steps  - n different prices, strictly rising (needs maxv >= n)
# Query modes (the budgets):
#   mix     - half are prices from the list, half random in 1..maxv
#   exact   - every budget equals some price (equality must count as affordable)
#   between - a price minus 1 or plus 1
#   low     - below the first price when possible (answer 0)
#   high    - at least the last price (answer n)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
qmode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)

if mode == "flat":
    vals = sorted(rng.sample(range(1, maxv + 1), min(4, maxv)))
    p = sorted(rng.choice(vals) for _ in range(n))
elif mode == "same":
    p = [maxv] * n
elif mode == "steps":
    p = sorted(rng.sample(range(1, maxv + 1), n))
else:
    p = sorted(rng.randint(1, maxv) for _ in range(n))

bs = []
for t in range(q):
    if qmode == "exact":
        b = rng.choice(p)
    elif qmode == "between":
        b = rng.choice(p) + rng.choice([-1, 1])
    elif qmode == "low":
        b = rng.randint(1, p[0] - 1) if p[0] > 1 else 1
    elif qmode == "high":
        b = rng.randint(p[-1], maxv)
    else:
        b = rng.choice(p) if t % 2 == 0 else rng.randint(1, maxv)
    bs.append(min(max(b, 1), 10**9))
print(n, q)
print(" ".join(map(str, p)))
print(" ".join(map(str, bs)))
