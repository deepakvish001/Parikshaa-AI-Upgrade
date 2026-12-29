import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)


def number():
    day = rng.choice([45291, 45292, 45350, 45351, 45352, 46081, 36585]) if rng.random() < 0.4 else rng.randint(20000, 59998)
    r = rng.random()
    if r < 0.3 and kind != "night":
        return day
    m = rng.choice([0, 1, 1439]) if kind == "night" else rng.randint(0, 1439)
    part = int(m * 1000000 / 1440 + 0.5)
    if kind == "night" and rng.random() < 0.7:
        part = rng.choice([999999, 999900, 999653, 999652, 347, 348, 1, 999000])
    elif r > 0.8:
        part = rng.randint(1, 999999)
    if abs(part * 144 % 100000 - 50000) < 200:
        part = 750000
    text = ("%d.%06d" % (day, part)).rstrip("0").rstrip(".")
    return text if kind == "text" and rng.random() < 0.6 else json.loads(text)


for _ in range(t):
    cells = []
    for i in range(rng.randint(0, n)):
        r = rng.random()
        if r < 0.1:
            cells.append(rng.choice([None, "", " "]))
        elif r < 0.2:
            cells.append(rng.choice(["not yet", "2026-03-04", "ask Imran", "कल", "45292?", "2024-01-01 18:00"]))
        else:
            v = number()
            cells.append(str(v) if rng.random() < 0.25 else v)
    print(json.dumps({"cells": cells}))
