# Args: seed t [mode]. Prints one test: t real dates written as DD-MM-YYYY, years 1900 to 2099.
# Modes: random (default), edge (days 01, 09, 10, 28, 29, 30, 31 and months 01, 09, 10, 12),
#        same (day number equals month number, like 07-07-2007).
import datetime
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
start = datetime.date(1900, 1, 1)
span = (datetime.date(2099, 12, 31) - start).days
lines = [str(t)]
while len(lines) < t + 1:
    if mode == "random":
        d = start + datetime.timedelta(days=rng.randint(0, span))
    else:
        y = rng.randint(1900, 2099)
        if mode == "same":
            m = rng.randint(1, 12)
            day = m
        else:
            m = rng.choice([1, 2, 9, 10, 12])
            day = rng.choice([1, 9, 10, 28, 29, 30, 31])
        try:
            d = datetime.date(y, m, day)
        except ValueError:
            continue
    lines.append(d.strftime("%d-%m-%Y"))
print("\n".join(lines))
