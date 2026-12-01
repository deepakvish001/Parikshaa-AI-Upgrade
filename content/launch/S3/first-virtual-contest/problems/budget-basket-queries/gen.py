# Args: seed n q mode. Prints one input: "n q", the n prices, then the q budgets on 1 line.
# Modes:
#   small - n and q up to 8, prices up to 20, many budgets exactly equal to a sum of the k cheapest
#   mixed - prices from 1 digit up to 10^9; budgets: exact sums, sums - 1, sums + 1, random, huge
#   exact - every budget is exactly the sum of the k cheapest for a random k (lower_bound gives k - 1)
#   huge  - prices near 10^9: the sum of 3 cheapest already passes 2^31 - 1
#   dup   - only a few different prices, many repeats
#   full  - prices 1..9 and every budget 1000000: every customer takes all n items
#             (a walk over the sorted prices per budget makes n * q steps)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "mixed"
rng = random.Random(seed)

if mode == "small":
    n, q = rng.randint(1, 8), rng.randint(1, 8)


def price():
    if mode == "small":
        return rng.randint(1, 20)
    if mode == "huge":
        return 10**9 - rng.randint(0, 99)
    if mode == "dup":
        return rng.choice([7, 50, 999, 123456, 10**9])
    if mode == "full":
        return rng.randint(1, 9)
    return rng.randint(1, 10 ** rng.randint(1, 9))


p = [price() for _ in range(n)]
pre = [0]
for x in sorted(p):
    pre.append(pre[-1] + x)
budgets = []
for _ in range(q):
    if mode == "full":
        budgets.append(1000000)
        continue
    k = rng.randint(0, n)
    c = rng.random()
    if mode == "exact" or c < 0.35:
        b = pre[k]
    elif c < 0.5:
        b = max(0, pre[k] - 1)
    elif c < 0.65:
        b = pre[k] + 1
    elif c < 0.9:
        b = rng.randint(0, pre[n])
    else:
        b = rng.randint(pre[n], 10**15)
    budgets.append(b)
print(f"{n} {q}")
print(" ".join(map(str, p)))
print(" ".join(map(str, budgets)))
