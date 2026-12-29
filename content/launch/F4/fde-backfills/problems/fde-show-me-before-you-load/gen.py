import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
who = ["Asha", "Zoë", "Tenzin", "sheet"]
for _ in range(t):
    meters = ["HP-%d" % i for i in range(1, rng.randint(1, max(1, n // 3)) + 1)]
    days = ["2023-0%d-30" % m for m in range(4, 4 + rng.randint(1, 5))]
    keys = [(m, d) for m in meters for d in days]
    rng.shuffle(keys)
    table = {}
    for m, d in keys[:rng.randint(0, min(n, len(keys)))]:
        table[m + " " + d] = {"kwh": rng.choice([0, rng.randint(1, 9), rng.randint(100, 999999)]), "by": rng.choice(who)}
    sheet = []
    for _ in range(rng.randint(0, n)):
        m, d = rng.choice(keys)
        old = table.get(m + " " + d, {"kwh": 50})["kwh"]
        kwh = rng.choice([old, old, 0, rng.randint(0, 9), rng.randint(100, 999999)])
        if rng.random() < 0.2:
            kwh = None
        if kind == "typed":
            m = rng.choice([m, m.lower(), " " + m, m + " ", " " + m.lower() + " "])
        row = {"meter": m, "day": d, "kwh": kwh}
        sheet.append(row)
        if kind == "again" and len(sheet) < n and rng.random() < 0.5:
            sheet.append({"meter": m, "day": d, "kwh": rng.choice([old, None, kwh, rng.randint(0, 999)])})
    print(json.dumps({"table": table, "sheet": sheet[:n]}))
