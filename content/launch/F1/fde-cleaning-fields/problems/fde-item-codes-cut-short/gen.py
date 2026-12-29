import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    width = rng.choice([3, 4, 6, 6, 8, 12])
    cells = []
    for _ in range(rng.randint(0, n)):
        r = rng.random()
        if kind == "zeros":
            d = str(rng.randint(1, 99)) + "0" * rng.randint(1, 4)
        else:
            d = str(rng.randint(0, 10 ** rng.randint(1, 7)))
        if kind == "long" and r < 0.6:
            d = "0" * rng.randint(0, 3) + "".join(rng.choice("0123456789") for _ in range(rng.randint(width - 1, width + 3)))
            cells.append(d)
        elif r < 0.2:
            cells.append(int(d) % 10 ** 11)
        elif r < 0.45:
            cells.append(float(int(d) % 10 ** 11))
        elif r < 0.6:
            cells.append(rng.choice(["", " "]) + d + ".0" + rng.choice(["", " "]))
        elif r < 0.8 and kind != "zeros":
            size = rng.choice(["7.0", "10.0", "6.5", "100", "0.0", "9"])
            cells.append(rng.choice(["GL-", "OT-", "S", "BX.", "NDL-0"]) + size)
        else:
            cells.append(rng.choice(["", " ", "  "]) + d.zfill(rng.choice([1, width, 2])) + rng.choice(["", " "]))
    print(json.dumps({"width": width, "cells": cells}))
