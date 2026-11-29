# Args: seed ylo yhi [mode]. Prints "d m y" with 1 <= d <= 40, 1 <= m <= 15 and ylo <= y <= yhi (1 <= ylo <= yhi <= 9999).
# Modes: any (default), real (a date that exists), end (the day is the last day of the month or 1 more),
# feb (29 February, or 28 or 30), century (29 February of a year that divides by 100).
import random
import sys

args = sys.stdin.readline().split()
seed, ylo, yhi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)


def month_len(m, y):
    leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0
    return [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]


y = rng.randint(ylo, yhi)
if mode == "real":
    m = rng.randint(1, 12)
    d = rng.randint(1, month_len(m, y))
elif mode == "end":
    m = rng.randint(1, 12)
    d = month_len(m, y) + rng.randint(0, 1)
elif mode == "feb":
    m = 2
    d = rng.choice([28, 29, 29, 30])
elif mode == "century":
    m, d = 2, 29
    y = rng.randint((ylo + 99) // 100, yhi // 100) * 100
else:
    d, m = rng.randint(1, 40), rng.randint(1, 15)
print(d, m, y)
