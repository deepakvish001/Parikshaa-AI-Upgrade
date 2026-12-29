import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = ["free", "S", "XL", "adjustable", "0417", "007", "12/14", "4.35g", "-", "00", "5.", ".5", "1,200", "12-14", "नाप", "2026-10-9", "kada", "-0417", "00.5"]


def number(places, big):
    left = rng.choice(["0", str(rng.randint(1, 9)), str(rng.randint(10, 99)), str(rng.randint(100, 10 ** big))])
    s = rng.choice(["", "", "", "-"]) + left
    k = rng.randint(0, places)
    return s + ("." + "".join(rng.choice("0123456789") for _ in range(k)) if k else "")


def date():
    return "%04d-%02d-%02d" % (rng.randint(2020, 2027), rng.randint(1, 12), rng.randint(1, 28))


print(t)
for _ in range(t):
    k = rng.choice(["whole", "decimal"]) if kind in ("numbers", "codes") else rng.choice(["whole", "decimal", "date", "text"])
    if k == "whole":
        col = {"kind": k, "digits": rng.randint(1, 8)}
    elif k == "decimal":
        d = rng.randint(1, 10)
        col = {"kind": k, "digits": d, "places": rng.randint(1, d)}
    elif k == "date":
        col = {"kind": k}
    else:
        col = {"kind": k, "length": rng.randint(1, 14)}
    values = []
    points = rng.randint(1, 5) if rng.random() < 0.6 else 0
    big = rng.choice([2, 3, 6, 12])
    for _ in range(rng.randint(0, n)):
        if rng.random() < 0.12:
            values.append(rng.choice([None, ""]))
        elif k == "date" and rng.random() < 0.9:
            values.append(date())
        elif k == "text" and rng.random() < 0.5:
            values.append(rng.choice(WORDS))
        else:
            values.append(number(points, big))
    odd = {"numbers": 0.0, "codes": 0.7, "mix": 0.35, "words": 0.9}[kind]
    if values and rng.random() < odd:
        for _ in range(rng.randint(1, 2)):
            w = rng.choice(["0417", "007", "00", "-0417", "00.5", "0004.2"]) if kind == "codes" else rng.choice(WORDS + [date()])
            values[rng.randrange(len(values))] = w
    print(json.dumps({"column": col, "values": values}))
