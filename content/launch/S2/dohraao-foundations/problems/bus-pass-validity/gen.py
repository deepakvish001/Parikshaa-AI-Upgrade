# Args: seed t mode. Prints one test file with t lines "issue today", years 2000..2099, today >= issue.
# Modes: random (gap 0..60 days), near (gap 28..32), leap (issue in February of a leap year, gap 28..32),
#        yearend (issue in December, gap 0..45), far (gap up to 3000 days), same (today = issue), exact (gap 30 or 31).
import datetime
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
first = datetime.date(2000, 1, 1)
last = datetime.date(2099, 12, 31)
leap_years = [y for y in range(2000, 2100) if y % 4 == 0]
lines = [str(t)]
for _ in range(t):
    while True:
        if mode == "leap":
            issue = datetime.date(rng.choice(leap_years), 2, rng.randint(1, 29))
        elif mode == "yearend":
            issue = datetime.date(rng.randint(2000, 2098), 12, rng.randint(1, 31))
        else:
            issue = first + datetime.timedelta(days=rng.randint(0, (last - first).days))
        if mode in ("near", "leap"):
            gap = rng.randint(28, 32)
        elif mode == "exact":
            gap = rng.choice([30, 31])
        elif mode == "yearend":
            gap = rng.randint(0, 45)
        elif mode == "far":
            gap = rng.randint(0, 3000)
        elif mode == "same":
            gap = 0
        else:
            gap = rng.randint(0, 60)
        today = issue + datetime.timedelta(days=gap)
        if today <= last:
            break
    lines.append(issue.strftime("%d-%m-%Y") + " " + today.strftime("%d-%m-%Y"))
print("\n".join(lines))
