import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    made = rng.randint(100, 1000)
    size = rng.randint(0, n)
    table, codes = [], []
    for site in ("Bhiwandi", "Hosur", "Sanand"):
        for i in range(1, size + 1):
            if len(table) >= 400 or rng.random() < 0.35:
                continue
            late = rng.random() < (0.5 if kind == "late" else 0.15)
            hand = rng.random() < (0.4 if kind == "hand" else 0.12)
            saved = made + rng.choice([0, 1, 1, 10]) if late else made - rng.choice([0, 1, 60, 90])
            table.append({"site": site, "code": "H-%d" % i if hand else "B-%d" % i, "by_hand": hand, "saved_at": saved, "gone": rng.random() < 0.3})
    rng.shuffle(table)
    share = {"empty": 0.05, "mix": 0.6, "late": 0.5, "hand": 0.6, "sites": 0.6}[kind]
    codes = ["B-%d" % i for i in range(1, size + 3) if rng.random() < share]
    codes += [rng.choice(codes) for _ in range(rng.randint(0, 2))] if codes else []
    rng.shuffle(codes)
    print(json.dumps({"table": table, "listing": {"site": rng.choice(["Bhiwandi", "Hosur", "Pune" if kind == "sites" else "Sanand"]), "made_at": made, "codes": codes[:400]}}))
