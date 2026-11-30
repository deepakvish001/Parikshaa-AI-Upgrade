# Args: seed hlo hhi dlo dhi [mode]. Prints "hh mm d" with hh in hlo..hhi, mm in 0..59 and d in dlo..dhi.
# Modes: range (default), back (the new time falls on the day before, so hh * 60 + mm + d < 0),
# fwd (it falls on the next day, so hh * 60 + mm + d >= 1440), edges (hh, mm and d at their ends).
import random
import sys

args = sys.stdin.readline().split()
seed, hlo, hhi, dlo, dhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)


def pick():
    return rng.randint(hlo, hhi), rng.randint(0, 59), rng.randint(dlo, dhi)


if mode == "edges":
    hh, mm, d = rng.choice([hlo, hhi]), rng.choice([0, 59]), rng.choice([dlo, dhi])
else:
    hh, mm, d = pick()
    for _ in range(100000):
        x = hh * 60 + mm + d
        if mode == "range" or (mode == "back" and x < 0) or (mode == "fwd" and x >= 1440):
            break
        hh, mm, d = pick()
print(hh, mm, d)
