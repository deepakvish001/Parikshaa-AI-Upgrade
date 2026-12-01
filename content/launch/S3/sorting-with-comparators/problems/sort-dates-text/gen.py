# Args: seed n mode. Prints one test: n lines "DD-MM-YYYY code", every date a real calendar date
# from 1900 to 2100.
# Modes:
#   small   - dates from 2 years, 3 months and 4 days, codes from 1..2 letters: many equal dates
#   random  - any date from 01-01-1900 to 31-12-2100, codes of 1..8 letters
#   sameday - only 5 different dates, so most files share a date (breaks an unstable sort)
#   dmtrap  - a small day often comes with a late year (breaks text order and day-first order)
#   years   - the same day and month, many different years
#   desc    - random dates, given newest first
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def days_in(m, y):
    if m == 2:
        return 29 if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0 else 28
    return 30 if m in (4, 6, 9, 11) else 31


def any_date():
    y = rng.randint(1900, 2100)
    m = rng.randint(1, 12)
    return (rng.randint(1, days_in(m, y)), m, y)


pool = [any_date() for _ in range(5)]
rows = []
for _ in range(n):
    if mode == "small":
        d, m, y = rng.choice([1, 9, 10, 28]), rng.choice([1, 2, 12]), rng.choice([1999, 2024])
    elif mode == "sameday":
        d, m, y = rng.choice(pool)
    elif mode == "dmtrap":
        y = rng.randint(1900, 2100)
        m = rng.randint(1, 12)
        d = rng.randint(1, 3) if y > 2000 else rng.randint(26, days_in(m, y))
    elif mode == "years":
        d, m, y = 15, 8, rng.randint(1900, 2100)
    else:
        d, m, y = any_date()
    if mode == "small":
        code = "".join(rng.choice("ab") for _ in range(rng.randint(1, 2)))
    else:
        code = "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, 8)))
    rows.append((y, m, d, code))
if mode == "desc":
    rows.sort(key=lambda r: (r[0], r[1], r[2]), reverse=True)
print(n)
print("\n".join(f"{d:02d}-{m:02d}-{y:04d} {c}" for y, m, d, c in rows))
