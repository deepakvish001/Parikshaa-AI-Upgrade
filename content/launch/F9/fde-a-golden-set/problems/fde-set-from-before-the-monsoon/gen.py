import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, kind = A[1], A[2], A[3]
kinds = ["pest", "disease", "water", "price", "seed", "weather", "manure"]
def day(lo, hi):
    x = rng.randint(lo, hi)
    return "2026-%02d-%02d" % (4 + x // 28, 1 + x % 28)
print(t)
for c in range(t):
    full = kind == "full"
    span = 6 if kind == "days" else 140
    now = span * 3 // 4
    today = day(now, now)
    m = n if full else rng.randint(0, n)
    names = ["N" + str(i + 1) for i in range(400 if full else rng.randint(2, 4 + n // 4))]
    quiet = set(rng.sample(names, len(names) // 2))
    use = rng.sample(kinds, rng.randint(1, 5))
    entries = []
    for i in range(1000 if full else rng.randint(0, 2 if kind == "share" else 6)):
        entries.append({"note": rng.choice(names), "on": day(0, span), "what": rng.choice(["changed", "changed", "changed" if kind == "days" else "withdrawn", "withdrawn" if rng.random() < 0.5 else "changed"])})
    if kind != "back":
        entries = [e for e in entries if e["note"] not in quiet or e["on"] > today or rng.random() < 0.1]
    else:
        for e in entries[:]:
            if e["what"] == "withdrawn" and rng.random() < 0.7:
                entries.append({"note": e["note"], "on": day(0, span), "what": "changed"})
    entries.sort(key=lambda e: e["on"])
    gold = []
    for i in range(m):
        gold.append({"id": "G" + str(i + 1), "kind": rng.choice(use), "checked": day(0, now), "notes": rng.sample(names, min(len(names), rng.randint(1, 2 if kind != "full" else 4)))})
    calls = {}
    for k in kinds:
        if rng.random() < (0.8 if k in use else 0.3):
            calls[k] = rng.choice([1, 2, 3, 4, 6, 8]) if kind == "share" else rng.randint(1, 100000) if full else rng.randint(1, 40)
    print(json.dumps({"today": today, "golden": gold, "notes": entries, "calls": calls}))
