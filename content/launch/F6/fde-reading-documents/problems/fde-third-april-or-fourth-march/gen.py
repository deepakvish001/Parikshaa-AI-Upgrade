import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)


def one_date(day_first, low):
    y = rng.choice([2025, 2026])
    m = rng.randint(1, 12)
    d = rng.randint(1, 12) if low or rng.random() < 0.6 else rng.randint(13, 28)
    if rng.random() < 0.1:
        d = min(m, 12)
    s = rng.choice("/-.")
    if rng.random() < 0.12:
        return "%d%s%02d%s%02d" % (y, s, m, s, d)
    a, b = (d, m) if day_first else (m, d)
    f = rng.choice(["%02d", "%d"])
    return f % a + s + f % b + s + rng.choice([str(y), str(y)[2:]])


def one_number(point, group, plain):
    whole = rng.choice([rng.randint(0, 999), rng.randint(1000, 99999), rng.randint(100000, 9999999)])
    text = str(whole)
    if whole >= 1000 and (plain or rng.random() < 0.7):
        text = "{:,}".format(whole).replace(",", group)
    if len(text) < 9 and rng.random() < (0.15 if plain else 0.5):
        k = 3 if plain else rng.choice([1, 2, 2, 3])
        if len(text) + 1 + k <= 12:
            text += point + "".join(rng.choice("0123456789") for _ in range(k))
    return text


for _ in range(t):
    df = rng.random() < 0.5
    low = kind == "open" or rng.random() < 0.3
    dates = [one_date(df, low) for _ in range(rng.randint(0, n))]
    if kind == "mixed" and dates and rng.random() < 0.4:
        dates.append(one_date(not df, False))
    if rng.random() < 0.05:
        dates.append(rng.choice(["31/02/2026", "29/02/2025", "00/05/2026", "29.2.24", "13/13/2026"]))
    pt, gr = (".", ",") if rng.random() < 0.5 else (",", ".")
    numbers = [one_number(pt, gr, low) for _ in range(rng.randint(0, n))]
    if kind == "mixed" and numbers and rng.random() < 0.4:
        numbers.append(one_number(gr, pt, False))
    if rng.random() < 0.05:
        numbers.append(rng.choice(["1,2,3", "1234,567", "12..5", "1,25,000", "1.234567", "12,34"]))
    top = "2026-%02d-%02d" % (rng.randint(1, 12), rng.randint(1, 28)) if kind == "tight" or rng.random() < 0.3 else "2027-01-04"
    if kind == "tight":
        dates = [d if rng.random() < 0.3 else re_d for d in dates for re_d in [one_date(df, True).replace("2026", "2025")]]
        dates = [d[:-2] + "25" if not d.startswith("20") and len(d) <= 8 else d for d in dates]
        if dates:
            m, d = int(top[5:7]), rng.randint(1, min(12, int(top[8:])))
            dates[rng.randrange(len(dates))] = "%d/%d/2026" % ((d, m) if df else (m, d))
    rng.shuffle(dates)
    print(json.dumps({"dates": dates[:40], "numbers": numbers[:40], "received": top}))
