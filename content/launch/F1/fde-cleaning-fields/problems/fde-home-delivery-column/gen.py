import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
YES = ["yes", "y", "true", "1", "haan", "ha", 1, True]
NO = ["no", "n", "false", "0", "nahi", "nahin", 0, False]
ODD = ["", " ", "   ", None, "maybe", "yes?", "call first", "NA", "-", "11", "10", "yess", "no yes", "hmm", "Sunday only", "none", "null", 2, 7, "शायद", "ye s"]


def dress(c):
    if not isinstance(c, str):
        return c
    c = rng.choice([c, c.upper(), c.title(), c])
    return rng.choice(["", "", " ", "  "]) + c + rng.choice(["", "", " "])


print(t)
for _ in range(t):
    cells = []
    for _ in range(rng.randint(0, n)):
        if kind == "raw":
            c = rng.choice([0, 1, True, False, None, "", "0", "1", 2])
        elif kind == "odd":
            c = rng.choice(ODD + ["yes", "no"])
        else:
            c = rng.choice(rng.choice([YES, NO, ODD]))
        cells.append(dress(c))
    print(json.dumps({"cells": cells}, ensure_ascii=False))
