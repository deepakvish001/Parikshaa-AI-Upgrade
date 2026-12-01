# Args: seed t [mode]. Prints one test: t loans "DD-MM-YYYY DD-MM-YYYY" in the years 2000..2099.
# Modes: random (default, loans of 0..120 days), edges (loans of exactly 13, 14, 15, 16, 29,
#        30, 31 or 32 days), leap (loans that cover 29 February of a leap year), long (loans of
#        up to the whole century), short (0..20 days), yearend (loans across 31 December).
import datetime
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
FIRST = datetime.date(2000, 1, 1)
LAST = datetime.date(2099, 12, 31)
SPAN = (LAST - FIRST).days


def fmt(d):
    return d.strftime("%d-%m-%Y")


lines = [str(t)]
for _ in range(t):
    if mode == "leap":
        y = rng.choice([y for y in range(2000, 2100) if y % 4 == 0])
        start = datetime.date(y, 2, rng.randint(1, 28)) - datetime.timedelta(days=rng.randint(0, 40))
        length = rng.randint((datetime.date(y, 2, 29) - start).days + 1, 120)
    elif mode == "yearend":
        y = rng.randint(2000, 2098)
        start = datetime.date(y, 12, rng.randint(1, 31))
        length = rng.randint(1, 60)
    else:
        start = FIRST + datetime.timedelta(days=rng.randint(0, SPAN))
        if mode == "edges":
            length = rng.choice([13, 14, 15, 16, 29, 30, 31, 32])
        elif mode == "long":
            length = rng.randint(0, SPAN)
        elif mode == "short":
            length = rng.randint(0, 20)
        else:
            length = rng.randint(0, 120)
    if (LAST - start).days < length:
        start = LAST - datetime.timedelta(days=length)
    if start < FIRST:
        start, length = FIRST, (LAST - FIRST).days
    end = start + datetime.timedelta(days=length)
    lines.append(f"{fmt(start)} {fmt(end)}")
print("\n".join(lines))
