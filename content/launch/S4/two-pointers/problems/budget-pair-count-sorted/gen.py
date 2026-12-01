# Args: seed n maxv x mode. Prints one test: "n x", then the n prices a[1..n] (not sorted).
# Size note: the statement allows n up to 2 * 10^5 and prices up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 999 (at most
# 4 bytes per value), and the tests with prices up to 10^9 use n up to 6 * 10^4.
# x is the budget; x = 0 in the args means "pick it": a random budget near maxv (about half the pairs fit).
# Modes:
#   random  - every price uniform in 1..maxv
#   equal   - every price is the same value v = maxv, so every pair sums to exactly 2 * maxv
#   sorted  - random prices, printed in increasing order
#   reverse - random prices, printed in decreasing order
#   pairs   - prices come in pairs (v, x - v), so many sums hit the budget exactly
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv, x = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if x == 0:
    x = rng.randint(max(2, maxv // 2), maxv + maxv // 2)

if mode == "equal":
    a = [maxv] * n
elif mode == "pairs":
    a = []
    while len(a) < n:
        v = rng.randint(max(1, x - maxv), min(maxv, x - 1))
        a.append(v)
        if len(a) < n:
            a.append(x - v)
    rng.shuffle(a)
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
    if mode == "sorted":
        a.sort()
    elif mode == "reverse":
        a.sort(reverse=True)
print(n, x)
print(" ".join(map(str, a)))
