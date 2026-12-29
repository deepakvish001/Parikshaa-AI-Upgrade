import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
items = ["Calf feed", "Calf feed, soft", "Cotton cake", "Mustard cake", "Mineral mix, 1 kg", "Dry fodder", "Bran/husk"]
print(t)
for _ in range(t):
    mark = rng.choice(",;\t|")
    width = rng.randint(2, 5)
    free = [m for m in ",;|" if m != mark]
    other = rng.choice(free)
    each = kind == "rivals" and rng.random() < 0.8
    copies = rng.choice([width - 2, width - 1, width - 1, 1]) if each else 0
    if kind == "rivals" and rng.random() < 0.3:
        copies = max(1, width - 2)
    lines = []
    for i in range(rng.randint(0 if kind == "mix" else 1, n)):
        row = [rng.choice(items), rng.choice(["50 kg", "40 kg", ""]), rng.choice(["1,250", "900", "2,10,000"]), rng.choice(["ok", "new; from May", "a|b", ""]), str(rng.randint(1, 99))][:width]
        row = [c.replace(mark, " ") or ("-" if mark == "\t" else "") for c in row]
        if each:
            row = [c.replace(other, " ") for c in row]
            row[0] += other.join([""] + ["x"] * copies)
        lines.append(rng.choice([mark, mark, " " + mark + " "]).join(row))
        if rng.random() < 0.15:
            lines.append(rng.choice(["", "   "]))
    if lines and rng.random() < (0.6 if kind == "broken" else 0.08):
        lines.insert(rng.randint(0, len(lines)), rng.choice(["Rates of the week", "Prices, taxes extra", "Sharma Mill; Rampur"]))
    print(json.dumps({"text": "\n".join(lines) + rng.choice(["", "\n"])}))
