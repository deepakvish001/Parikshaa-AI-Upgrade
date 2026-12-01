# Args: seed total mode. Prints one input: t, then t tests ("n B", then n prices).
# total is the sum of n over all tests (for 1-test modes: the single n).
# Modes:
#   small  - up to 5 tiny tests, n 1..8, prices 1..12 (the brute checks these)
#   order  - expensive gifts early in the list: "take what fits in the given order" buys too few
#   big    - prices near 10^9 and budgets of a few times 10^9: an int total wraps around
#   ties   - many equal prices
#   zero   - budgets below the cheapest price: 0 gifts
#   all    - budgets of at least the sum of all prices: every gift
#   many   - 10^4 tests of n = 5
#   one    - 1 test of size total
#   random - random sizes, prices and budgets
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
MAXP = 10**9


def split(total, lo, hi):
    sizes = []
    while total > 0 and len(sizes) < 10**4:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


def budget(p):
    s = sorted(p)
    k = rng.randint(0, len(p))
    base = sum(s[:k])
    if k < len(p) and rng.random() < 0.7:
        base += rng.randint(0, s[k] - 1)
    return base


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 8)
        p = [rng.randint(1, 12) for _ in range(n)]
        tests.append((rng.randint(0, sum(p) + 3), p))
elif mode == "order":
    for n in split(total, 4, 3000):
        cheap = [rng.randint(1, 1000) for _ in range(n)]
        k = rng.randint(2, n)
        B = sum(sorted(cheap)[:k])
        cheap[0] = rng.randint(B // 2 + 1, max(B // 2 + 1, B))
        tests.append((B, cheap))
elif mode == "big":
    for n in split(total, 3, 3000):
        p = [rng.randint(MAXP - 10**7, MAXP) for _ in range(n)]
        k = rng.randint(3, min(n, 30)) if n >= 3 else n
        tests.append((sum(sorted(p)[:k]) + rng.randint(0, 10**6), p))
elif mode == "ties":
    for n in split(total, 1, 4000):
        v = rng.randint(1, 50)
        p = [rng.choice([v, v, v, v + 1, rng.randint(1, 100)]) for _ in range(n)]
        tests.append((budget(p), p))
elif mode == "zero":
    for n in split(total, 1, 200):
        p = [rng.randint(2, MAXP) for _ in range(n)]
        tests.append((rng.randint(0, min(p) - 1), p))
elif mode == "all":
    for n in split(total, 1, 4000):
        p = [rng.randint(1, MAXP) for _ in range(n)]
        tests.append((min(10**14, sum(p) + rng.randint(0, 10**6)), p))
else:
    if mode == "many":
        sizes = [5] * min(10**4, total // 5)
    elif mode == "one":
        sizes = [total]
    else:
        sizes = split(total, 1, 5000)
    for n in sizes:
        top = rng.choice([10, 1000, MAXP])
        p = [rng.randint(1, top) for _ in range(n)]
        tests.append((budget(p), p))
out = [str(len(tests))]
for B, p in tests:
    out.append(f"{len(p)} {B}")
    out.append(" ".join(map(str, p)))
print("\n".join(out))
