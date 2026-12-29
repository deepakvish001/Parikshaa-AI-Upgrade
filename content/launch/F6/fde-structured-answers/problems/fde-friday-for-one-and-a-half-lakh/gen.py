import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
MONTHS = "January February March April May June July August September October November December".split()
DAYS = "Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split()
ODD_DAYS = ["next friday", "this weekend", "12/01/27", "3 Marsh", "in March", "13", "2027/03/04", "3rd", "day after tomorrow", "Sept 4", "tues", "3 4", "", "1/2/3", "4 March or 5 March", "3 rd March", "123/4"]
ODD_MONEY = ["40-50k", "around 2 lakh", "cheap", "", "2 lakh 50 thousand", "1.234 lakh", "Rs", "5 USD", "50k per head", ",500", "4.", "-500", "two lakh", "1 200", "₹₹50", "k", "10 million", "1,,000"]


def shown(word):
    return rng.choice([word, word.lower(), word.upper()])


print(t)
for _ in range(t):
    sent = date(2024, 1, 1) + timedelta(days=rng.randint(0, 4382))
    if kind == "leap" and rng.random() < 0.5:
        sent = date(rng.randint(2024, 2035), rng.choice([2, 3]), rng.choice([1, 28]))
    x = rng.random()
    if x < 0.12:
        when = rng.choice(ODD_DAYS + [None])
    elif x < 0.18:
        when = shown(rng.choice(["today", "tomorrow"]))
    elif x < (0.5 if kind == "days" else 0.28):
        day = rng.choice(DAYS)
        when = shown(rng.choice([day, day[:3]]))
    else:
        near = sent + timedelta(days=rng.choice([-1, 0, 1, rng.randint(-200, 200)]))
        d, m = near.day, near.month
        if kind == "leap" and rng.random() < 0.6:
            d, m = rng.choice([(29, 2), (30, 2), (31, 4), (31, 12), (1, 3), (31, 11)])
        year = rng.choice(["", "", str(near.year), str(sent.year + rng.randint(-1, 3))])
        num = rng.choice([str(d), "%02d" % d])
        y = rng.random()
        if y < 0.4:
            name = shown(rng.choice([MONTHS[m - 1], MONTHS[m - 1][:3]]))
            num += rng.choice(["", "", "st", "nd", "rd", "th", "TH"])
            when = rng.choice(["%s %s", "%s  %s"]) % ((num, name) if rng.random() < 0.5 else (name, num))
            if year:
                when += rng.choice([" ", ", ", ","]) + year
        elif y < 0.85:
            sep = rng.choice("/-")
            mon = rng.choice([str(m), "%02d" % m])
            if rng.random() < 0.2:
                num, mon = mon, num
            when = num + sep + mon + (sep + year if year else "")
        else:
            when = "%04d-%02d-%02d" % (sent.year + rng.randint(0, 1), m, d)
    if rng.random() < 0.15 and when is not None:
        when = " " + when + rng.choice(["", " "])
    if rng.random() < (0.35 if kind == "odd" else 0.1):
        budget = rng.choice(ODD_MONEY + [None])
    else:
        w = rng.choice([rng.randint(0, 9), rng.randint(1, 99), rng.randint(100, 10**n)])
        s = rng.choice([str(w), format(w, ",")])
        if w > 99999 and rng.random() < 0.5:
            s = "%d,%02d,%03d" % (w // 100000, w // 1000 % 100, w % 1000)
        if rng.random() < 0.6:
            s += "." + rng.choice([str(rng.randint(0, 9)), "%02d" % rng.randint(0, 99)])
        budget = rng.choice(["", "", "₹", "Rs ", "Rs. ", "rs.", "INR ", "₹ "]) + s
        if rng.random() < 0.6:
            budget += rng.choice(["", " "]) + shown(rng.choice(["k", "thousand", "lakh", "lac", "crore"]))
        budget += rng.choice(["", "", "", "/-", " /-", " "])
    print(json.dumps({"when": when, "budget": budget, "sent_on": sent.isoformat()}, ensure_ascii=False).replace("  ", " \\u0020"))
