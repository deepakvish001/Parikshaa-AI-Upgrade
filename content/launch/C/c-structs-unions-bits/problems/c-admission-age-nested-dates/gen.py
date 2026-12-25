import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import datetime
n, kind = A[1], A[2]
def rd(a, b):
    return a + datetime.timedelta(days=rng.randint(0, (b - a).days))
lo, hi = datetime.date(1990, 1, 1), datetime.date(2050, 12, 31)
print(n)
base = rd(datetime.date(2010, 1, 1), datetime.date(2020, 12, 31))
for i in range(n):
    if kind == "month":
        b = datetime.date(2012, 6, rng.randint(1, 30))
        j = datetime.date(2018, 6, rng.randint(1, 30))
    elif kind == "leap":
        b = datetime.date(rng.choice([2008, 2012, 2016]), 2, 29)
        y = rng.randint(2018, 2026)
        j = datetime.date(y, rng.choice([2, 3]), rng.choice([1, 28]))
    elif kind == "same":
        b = base
        j = rd(base, hi)
    elif kind == "birthday":
        y = rng.randint(1991, 2040)
        m, d = rng.randint(1, 12), rng.randint(2, 27)
        b = datetime.date(y, m, d)
        j = datetime.date(y + rng.randint(1, 8), m, d + rng.randint(-1, 1))
    elif kind == "close":
        b = rd(datetime.date(2014, 1, 1), datetime.date(2014, 12, 31)) if i % 2 else rd(datetime.date(2013, 12, 1), datetime.date(2014, 2, 1))
        j = rd(datetime.date(2019, 1, 1), datetime.date(2020, 12, 31))
    else:
        b = rd(lo, hi)
        j = rd(b, hi)
    print(rng.randint(1, 100000), b.day, b.month, b.year, j.day, j.month, j.year)
