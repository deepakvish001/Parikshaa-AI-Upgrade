# Args: seed n m kmode V [vmode]. Prints one test: "n m k", n paratha prices, m drink prices, all in 1..V.
# Size note: the stated limits are n, m <= 10^5 and prices up to 10^9. 2 * 10^5 prices of 10 digits do not fit in
# 1 test under 900 KB, so the tests with n = m = 10^5 (10^10 combos) use prices of at most 2 digits, and the tests
# with prices near 10^9 have n + m <= 7.6 * 10^4.
# kmode (which place is asked):
#   rand    - k uniform in 1..n*m
#   first   - k = 1, the cheapest combo
#   last    - k = n*m, the dearest combo
#   mid     - k = n*m // 2 + 1, about the median
#   groupend  - k = number of combos costing at most some combo's price X: place k is the LAST of its ties
#   groupnext - k = that number + 1 (or n*m): place k is the first of the next price
#   big     - k uniform in the top half of 1..n*m (large k when n*m > 2^31)
# vmode (the prices):
#   rand    - uniform in 1..V
#   few     - only 5 different prices in each list: long runs of equal combo prices
#   equal   - every paratha costs V, every drink costs V
#   apart   - parathas cheap (1..V/10), drinks dear (V/2..V)
#   steps   - prices that are multiples of V/20 (plus 1): many equal sums
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
kmode = args[3] if len(args) > 3 else "rand"
V = int(args[4]) if len(args) > 4 else 10**9
vmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)


def prices(cnt, which):
    if vmode == "rand":
        return [rng.randint(1, V) for _ in range(cnt)]
    if vmode == "few":
        pool = [rng.randint(1, V) for _ in range(5)]
        return [rng.choice(pool) for _ in range(cnt)]
    if vmode == "equal":
        return [V] * cnt
    if vmode == "apart":
        if which == 0:
            return [rng.randint(1, max(1, V // 10)) for _ in range(cnt)]
        return [rng.randint(max(1, V // 2), V) for _ in range(cnt)]
    if vmode == "steps":
        step = max(1, V // 20)
        return [min(V, step * rng.randint(0, 20) + 1) for _ in range(cnt)]
    raise SystemExit("unknown vmode " + vmode)


p = prices(n, 0)
d = prices(m, 1)
total = n * m
if kmode == "rand":
    k = rng.randint(1, total)
elif kmode == "first":
    k = 1
elif kmode == "last":
    k = total
elif kmode == "mid":
    k = total // 2 + 1
elif kmode in ("groupend", "groupnext"):
    import bisect
    sd = sorted(d)
    x = rng.choice(p) + rng.choice(d)
    k = sum(bisect.bisect_right(sd, x - a) for a in p)
    if kmode == "groupnext":
        k = min(total, k + 1)
elif kmode == "big":
    k = rng.randint(total // 2 + 1, total)
else:
    raise SystemExit("unknown kmode " + kmode)
sys.stdout.write(f"{n} {m} {k}\n" + " ".join(map(str, p)) + "\n" + " ".join(map(str, d)) + "\n")
