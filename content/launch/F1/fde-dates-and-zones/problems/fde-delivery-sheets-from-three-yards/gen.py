import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
import calendar
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    y = rng.randint(2015, 2035)
    sent = date(y, 1, 1) + timedelta(days=rng.randint(0, 364))
    day_first = rng.random() < 0.5
    cells = []
    for i in range(rng.randint(0, n)):
        if rng.random() < 0.12:
            cells.append(None)
            continue
        back = rng.randint(0, 20) if kind == "fresh" else rng.randint(0, 300)
        d = sent - timedelta(days=back)
        if kind in ("small", "late", "fresh") and rng.random() < 0.93:
            d = d.replace(day=rng.randint(1, 12))
            if kind == "small" and rng.random() < 0.5:
                d = d.replace(day=d.month)
            if d > sent and rng.random() < 0.97:
                d = d - timedelta(days=d.day)
                d = d.replace(day=min(d.day, 12))
        if d.year < 2015:
            d = date(2015, 1, 1)
        a, b = (d.day, d.month) if day_first else (d.month, d.day)
        if rng.random() < (0.05 if kind == "mix" else 0.01):
            a, b = b, a
        cells.append(("%02d/%02d/%d" if rng.random() < 0.5 else "%d/%d/%d") % (a, b, d.year))
    if kind == "late" and cells and rng.random() < 0.7:
        d = sent.replace(day=min(sent.day, 12))
        a, b = (d.day, d.month) if day_first else (d.month, d.day)
        cells[-1] = "%d/%d/%d" % (a, b, d.year)
    print(json.dumps({"sent_on": sent.isoformat(), "cells": cells}))
