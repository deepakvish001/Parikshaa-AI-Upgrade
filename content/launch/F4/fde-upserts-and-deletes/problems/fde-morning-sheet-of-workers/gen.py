import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha Kale", "Imran Shaikh", "Sunita Pawar", "Joseph D'Souza", "Ravi Jadhav", "सीमा यादव", "Meena More", "Zoë Pinto"]
print(t)
for _ in range(t):
    codes = [str(i) for i in range(1, max(2, rng.randint(1, n)) + 1)]
    if kind == "shared":
        codes = codes[: max(1, len(codes) // 3)]
    pairs = [(b, c) for b in ("Pune", "Nashik") for c in codes]
    rng.shuffle(pairs)
    have = pairs[: rng.randint(0, min(60, len(pairs)))]
    ids = rng.sample(range(1, 4 * len(have) + 2), len(have)) if kind != "tidy" else list(range(1, len(have) + 1))
    table = [{"id": i, "branch": b, "code": c, "name": rng.choice(NAMES), "phone": "70000" + str(rng.randint(10000, 10000 + n))} for i, (b, c) in zip(ids, have)]
    sheet = []
    for _ in range(rng.randint(0, min(60, n))):
        old = rng.choice(table) if table and rng.random() < 0.6 else None
        if sheet and rng.random() < (0.5 if kind == "twice" else 0.15):
            old = rng.choice(sheet)
        if old:
            row = {k: old[k] for k in ("branch", "code", "name", "phone")}
            if rng.random() < 0.5:
                row[rng.choice(["name", "phone"])] = rng.choice(NAMES) if rng.random() < 0.5 else "7000099999"
        else:
            b, c = rng.choice(pairs)
            row = {"branch": b, "code": c, "name": rng.choice(NAMES), "phone": "70000" + str(rng.randint(10000, 99999))}
        sheet.append(row)
    print(json.dumps({"table": table, "sheet": sheet}))
