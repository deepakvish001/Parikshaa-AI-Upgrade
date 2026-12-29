import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = {"whole": ["size", "stone count", "tray"], "decimal": ["net wt", "gross wt", "wastage"], "date": ["ready on", "hallmarked on"], "yesno": ["sold", "exchange"]}
GOOD = {
    "whole": ["7", "12", "0", "-3", "14", "007"],
    "decimal": ["4.350", "12", "0.75", "-1.5", "18.0"],
    "date": ["2026-10-09", "2024-02-29", "2026-12-31"],
    "yesno": ["yes", "No", "Y", "n", "YES"],
}
ODD = {
    "whole": ["12.0", "free", "1_000", "+5", "--4", "12 14", "१२", "2²", "-", "1,200", "14 no."],
    "decimal": ["4.35g", "nan", "1e3", ".5", "5.", "4,350", "1_0.5", "inf", "4.3.5", "4 .5", "- 2"],
    "date": ["2026-02-29", "20261009", "09-10-2026", "2026-6-31", "2026-06-31", "2026-13-01", "2026-10-09x", "2026/10/09", "tomorrow", "0000-01-01"],
    "yesno": ["true", "1", "yess", "haan", "ye", "no.", "-"],
}
print(t)
for _ in range(t):
    pairs = [(name, k) for k in NAMES for name in NAMES[k]]
    pairs = rng.sample(pairs, rng.randint(1, min(8, len(pairs))))
    rate = {"mix": 0.25, "odd": 0.8, "blank": 0.2, "tie": 0.4, "clean": 0.0}[kind]
    rows = []
    few = {k: rng.sample(ODD[k], 2) for k in ODD}
    for _ in range(rng.randint(0, n)):
        row = {}
        for name, k in pairs:
            r = rng.random()
            if r < (0.45 if kind == "blank" else 0.12):
                c = rng.choice(["", " ", "   ", None, "missing"])
                if c == "missing":
                    continue
                row[name] = c
                continue
            v = rng.choice(few[k] if rng.random() < 0.5 else ODD[k]) if rng.random() < rate else rng.choice(GOOD[k])
            row[name] = rng.choice(["", "", " "]) + v + rng.choice(["", "", "  "])
        if rng.random() < 0.3:
            row["remarks"] = rng.choice(["urgent", "call Bhavna", ""])
        rows.append(row)
    print(json.dumps({"types": {a: b for a, b in pairs}, "rows": rows}))
