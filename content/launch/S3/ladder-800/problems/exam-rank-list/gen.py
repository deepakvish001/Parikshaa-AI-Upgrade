# Args: seed t mode. Prints one test: t, then for each list a line with n and n lines
# "roll x y" (roll numbers different inside a list).
# Modes:
#   small  - n from 1 to 8, marks from 0 to 6 so totals tie often (the brute checks it)
#   many   - n from 1 to 5, marks from 0 to 10: many short lists
#   ties   - few different totals and weaker papers, roll numbers in random order:
#            the tie rules decide almost every place (breaks a total-only sort)
#   digits - full ties between roll numbers of different lengths, like 9 and 100
#            (breaks comparing roll numbers as text)
#   mix    - about 50000 records in all, marks from 0 to 100
#   bigroll- roll numbers up to 10^9
#   one    - every list has n = 1
# Every mode keeps the input under 1 MiB (at most 50000 records).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 50000

lists = []
each = max(1, BUDGET // t)
for _ in range(t):
    if mode == "small":
        n = rng.randint(1, 8)
        rolls = rng.sample(range(1, 31), n)
        recs = [(r, rng.randint(0, 6), rng.randint(0, 6)) for r in rolls]
    elif mode == "many":
        n = rng.randint(1, 5)
        rolls = rng.sample(range(1, 200), n)
        recs = [(r, rng.randint(0, 10), rng.randint(0, 10)) for r in rolls]
    elif mode == "one":
        recs = [(rng.randint(1, 10 ** 9), rng.randint(0, 100), rng.randint(0, 100))]
    elif mode == "ties":
        n = max(2, each)
        rolls = rng.sample(range(1, 10 ** 6), n)
        pairs = [(rng.randint(60, 70), rng.randint(60, 70)) for _ in range(6)]
        recs = []
        for r in rolls:
            x, y = rng.choice(pairs)
            if rng.random() < 0.5:
                x, y = y, x
            recs.append((r, x, y))
    elif mode == "digits":
        n = max(2, each)
        pool = list(range(1, 10)) + list(range(10, 100)) + list(range(100, 1000)) + list(range(1000, 100000))
        rolls = rng.sample(pool, n)
        recs = [(r, rng.choice([70, 80]), 75) for r in rolls]
    elif mode == "bigroll":
        n = max(1, each)
        rolls = rng.sample(range(1, 10 ** 9 + 1), n)
        recs = [(r, rng.randint(0, 100), rng.randint(0, 100)) for r in rolls]
    else:  # mix
        n = rng.randint(1, each)
        rolls = rng.sample(range(1, 10 ** 6), n)
        recs = [(r, rng.randint(0, 100), rng.randint(0, 100)) for r in rolls]
    lists.append(recs)
lines = [str(t)]
for recs in lists:
    lines.append(str(len(recs)))
    lines.extend(f"{r} {x} {y}" for r, x, y in recs)
print("\n".join(lines))
