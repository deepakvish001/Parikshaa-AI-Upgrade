# Args: seed n maxd mode. Prints one test: "n", then n lines "day problem-id category".
# The 5 categories, in their fixed order: misread edge-case overflow algorithm typo.
# Modes:
#   random   - every category equally likely, days uniform in 1..maxd
#   skew     - category weights 5:1:3:8:2, days uniform
#   tie      - every category the same number of times (n rounded down to a multiple of 5, at least 5)
#   pairtie  - 2 random categories with n // 3 lines each, the rest spread over the other 3
#   one      - every line has 1 category
#   missing  - only 2 or 3 categories appear
#   dayties  - days only in 1..3, so the largest day repeats on many lines
#   oldlast  - the last line has day 1 and the largest day is on line 1 (the most recent is not the last line)
import random
import sys

CATS = ["misread", "edge-case", "overflow", "algorithm", "typo"]
args = sys.stdin.readline().split()
seed, n, maxd = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
ALNUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"


def pid():
    return rng.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ") + "".join(rng.choice(ALNUM) for _ in range(rng.randint(0, 9)))


if mode == "skew":
    cats = rng.choices(CATS, weights=[5, 1, 3, 8, 2], k=n)
elif mode == "tie":
    n = max(5, n - n % 5)
    cats = CATS * (n // 5)
    rng.shuffle(cats)
elif mode == "pairtie":
    a, b = rng.sample(CATS, 2)
    rest = [c for c in CATS if c not in (a, b)]
    big = max(1, n // 3)
    cats = [a] * big + [b] * big + [rest[i % 3] for i in range(max(0, n - 2 * big))]
    cats = cats[:n]
    rng.shuffle(cats)
elif mode == "one":
    c = rng.choice(CATS)
    cats = [c] * n
elif mode == "missing":
    pool = rng.sample(CATS, rng.randint(2, 3))
    cats = [rng.choice(pool) for _ in range(n)]
else:
    cats = [rng.choice(CATS) for _ in range(n)]

if mode == "dayties":
    days = [rng.randint(1, min(3, maxd)) for _ in range(n)]
else:
    days = [rng.randint(1, maxd) for _ in range(n)]
if mode == "oldlast" and n >= 2:
    days[0] = maxd
    days[-1] = 1
    for i in range(1, n - 1):
        days[i] = rng.randint(1, max(1, maxd - 1))
print(n)
print("\n".join(f"{days[i]} {pid()} {cats[i]}" for i in range(n)))
