# Args: seed [mode]. Prints one real date "d m y".
# Modes: random (default), min (1 1 1900), max (31 12 2100), small (day and month below 10),
# big (day 10..31, month 10..12, year 2050..2100), leap (29 2 in a leap year).
import calendar
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "random"
rng = random.Random(seed)
if mode == "min":
    d, m, y = 1, 1, 1900
elif mode == "max":
    d, m, y = 31, 12, 2100
elif mode == "small":
    y = rng.randint(1900, 2100)
    m = rng.randint(1, 9)
    d = rng.randint(1, 9)
elif mode == "big":
    y = rng.randint(2050, 2100)
    m = rng.randint(10, 12)
    d = rng.randint(10, calendar.monthrange(y, m)[1])
elif mode == "leap":
    y = rng.choice([v for v in range(1904, 2097, 4) if calendar.isleap(v)])
    m, d = 2, 29
else:
    y = rng.randint(1900, 2100)
    m = rng.randint(1, 12)
    d = rng.randint(1, calendar.monthrange(y, m)[1])
print(f"{d} {m} {y}")
