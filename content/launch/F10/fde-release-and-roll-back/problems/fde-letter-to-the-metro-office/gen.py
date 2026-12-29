import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
PARTS = ["coins", "cards", "passes", "printer", "screen", "voice"]
TEXTS = ["Takes the new ₹20 coin", "Receipt shows the station's name", "Card slot answers faster", "Printer paper must be 80 mm", "Pass renewal at the machine",
         "Screen is readable in sunlight", "Voice in two more languages", "Coin box alarm sounds once", "Night mode saves power", "Clean the card slot every week"]
print(t)
for _ in range(t):
    top = 12 if kind == "tens" else 3
    pool = sorted({(5, rng.randint(7, 7 + top), rng.randint(0, 2)) for _ in range(rng.randint(3, 9))} | {(5, 9, 2), (5, 10, 0)})
    a, b = sorted(rng.sample(range(len(pool)), 2))
    ids = rng.sample(range(100, 100 + 3 * n + 5), rng.randint(0 if kind == "mix" else 1, n))
    rows = []
    for i in ids:
        r = {"id": i, "in": rng.choice(pool), "part": rng.choice(PARTS + ["all"]), "kind": rng.choice(["act", "new", "fixed"]), "text": rng.choice(TEXTS) + " (" + str(i) + ")"}
        if rng.random() < 0.15:
            r["inside"] = True
        rows.append(r)
    free = {r["id"]: r for r in rows}
    for r in rows:
        if r["id"] in free and rng.random() < (0.7 if kind == "undo" else 0.25):
            older = [o for o in free.values() if o["in"] <= r["in"] and o["id"] != r["id"]]
            if older:
                o = rng.choice(older)
                r["undoes"] = o["id"]
                del free[o["id"]], free[r["id"]]
    for r in rows:
        r["in"] = ".".join(map(str, r["in"]))
    print(json.dumps({"changes": rows, "runs": ".".join(map(str, pool[a])), "goes_to": ".".join(map(str, pool[b])), "parts": sorted(rng.sample(PARTS, rng.randint(1, 5)))}))
