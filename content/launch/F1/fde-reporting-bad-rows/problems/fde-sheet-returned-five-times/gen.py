import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha Rawat", "Imran Ali", "Lobsang", "Meera K.", "Joseph Toppo", "\u0938\u0940\u092e\u093e", "R\u00e9ka", "Bablu"]
bad = {"clean": 0.05, "mix": 0.3, "torn": 0.65, "fit": 0.1}[kind]
def empty():
    return rng.choice([None, "", " ", "   ", "ABSENT"])
print(t)
for _ in range(t):
    rows = []
    for _ in range(rng.randint(n // 2, n)):
        c = rng.randint(1, 12)
        gap = rng.choice([3, 4, 8, 9]) if kind == "fit" else rng.choice([4, 5, 5, 6, 6, 7, 8, 3, 9, 14])
        row = {"name": rng.choice(NAMES), "class": str(c), "age": str(c + gap), "phone": str(rng.randint(6 * 10**9, 10**10 - 1))}
        if rng.random() < bad:
            row["name"] = empty()
        if rng.random() < bad:
            row["class"] = rng.choice([empty(), "0", "13", "VI", "UKG", "6th", "7.0", "-3", "0" + str(c), "\u096c"])
        if rng.random() < bad:
            row["age"] = rng.choice([empty(), "11 yrs", "9.5", "-9", "ten", "0" + str(c + 5), "0", "\u0967\u0967"])
        if rng.random() < bad:
            p = row["phone"]
            row["phone"] = rng.choice([empty(), p[:9], p + "1", "+91" + p, p[:5] + " " + p[5:], "NA", "0" * 10, "+" + p[:9]])
        for k in list(row):
            if row[k] == "ABSENT":
                del row[k]
            elif row[k] and rng.random() < 0.2:
                row[k] = " " * rng.randint(0, 2) + row[k] + " "
        rows.append(row)
    print(json.dumps(rows))
