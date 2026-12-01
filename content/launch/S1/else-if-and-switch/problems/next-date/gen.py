# Args: seed ylo yhi [mode]. Prints a real date "d m y" with ylo <= y <= yhi (1 <= ylo <= yhi <= 9999),
# never 31 12 9999 (it has no next day here).
# Modes: any (default), end (the last day of its month), feb (28 or 29 February), dec (31 December).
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
if mode == "end":
    m = rng.randint(1, 12)
    d = month_len(m, y)
elif mode == "feb":
    m = 2
    d = rng.randint(28, month_len(2, y))
elif mode == "dec":
    m, d = 12, 31
else:
    m = rng.randint(1, 12)
    d = rng.randint(1, month_len(m, y))
if (d, m, y) == (31, 12, 9999):
    d = 30
print(d, m, y)
