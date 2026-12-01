# Args: seed n q mode. Prints one test: "n q", the n daily litres, then q lines "l r" (1-based, l <= r).
# Size note: the stated limits are n <= 10^5, q <= 10^5 and a_i <= 10^9. A test with 10^5 values of 10 digits would
# be about 1.1 MB, over the 900 KB cap, so the tests with n = 10^5 use short values (modes "short" and "full", values
# 0..9) and at most 8.5 * 10^4 queries (each query line is 8 or more bytes); the tests with values near 10^9 keep
# n <= 5 * 10^4 and q <= 2.5 * 10^4; the one test with q = 10^5 has n <= 9999, so its query lines are shorter.
# Modes:
#   random - values 0..10^9, random ranges
#   small  - values 0..20, random ranges (the brute checks these)
#   big    - every value 10^9 - k for small k: totals far above 2^31 - 1, so 32-bit prefixes break
#   short  - values 0..9, random ranges
#   full   - values 0..9; every range starts in days 1..9 and ends in the last 10 days (the slow loop's worst case)
#   single - values 0..10^9, every query is one day (l = r)
#   edges  - values 0..10^9, ranges that touch day 1 or day n
#   zeros  - most values 0, a few big ones
#   whole  - values near 10^9, every query is the whole register (l = 1, r = n): the biggest totals
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
TOP = 10**9

if mode == "small":
    a = [rng.randint(0, 20) for _ in range(n)]
elif mode in ("big", "whole"):
    a = [TOP - rng.randint(0, 9) for _ in range(n)]
elif mode in ("short", "full"):
    a = [rng.randint(0, 9) for _ in range(n)]
elif mode == "zeros":
    a = [rng.randint(1, TOP) if rng.random() < 0.05 else 0 for _ in range(n)]
else:
    a = [rng.randint(0, TOP) for _ in range(n)]


def one():
    if mode == "full":
        l = rng.randint(1, min(9, n))
        return l, rng.randint(max(l, n - 9), n)
    if mode == "whole":
        return 1, n
    if mode == "single":
        x = rng.randint(1, n)
        return x, x
    if mode == "edges":
        k = rng.randint(1, n)
        return (1, k) if rng.random() < 0.5 else (k, n)
    l, r = rng.randint(1, n), rng.randint(1, n)
    return min(l, r), max(l, r)


qs = [one() for _ in range(q)]
lines = [f"{n} {q}", " ".join(map(str, a))] + [f"{l} {r}" for l, r in qs]
print("\n".join(lines))
