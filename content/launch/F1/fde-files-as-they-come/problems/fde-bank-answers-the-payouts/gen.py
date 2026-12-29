import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
people = ["ASHA DEVI", "BHOLA YADAV", "JOS\u00c9 K", "MEENA", "D SOUZA", "", "007 STORES", "RAVI  K"]
LAYOUTS = [
    [["account", 2, 13, "text"], ["name", 14, 25, "text"], ["amount", 26, 35, "paise"], ["status", 36, 37, "text"], ["why", 38, 45, "text"]],
    [["ref", 2, 5, "text"], ["amount", 6, 14, "paise"], ["fee", 15, 19, "paise"], ["account", 21, 30, "text"], ["name", 32, 43, "text"]],
    [["status", 2, 2, "text"], ["account", 3, 12, "text"], ["name", 15, 24, "text"], ["amount", 27, 36, "paise"]],
]
print(t)
for _ in range(t):
    layout = rng.choice(LAYOUTS)
    width = layout[-1][2] + rng.choice([0, 0, 3])
    out = ["H20261114" + rng.choice(["", " DAIRY PAYOUT"])] if rng.random() < 0.8 else []
    count = rng.randint(0, n)
    for i in range(count):
        row = ["D"] + [rng.choice("  *") if rng.random() < 0.1 else " " for _ in range(width - 1)]
        for name, first, last, what in layout:
            size = last - first + 1
            if what == "paise":
                blank = 0.5 if kind == "short" else 0.12
                minus = 0.6 if kind == "back" else 0.2
                digits = str(rng.choice([0, 50, rng.randint(1, 10 ** (size - 1) - 1)]))[: size - 1].zfill(size - 1)
                piece = "" if rng.random() < blank else digits + ("-" if rng.random() < minus else " ")
            elif name == "account":
                piece = str(rng.randint(1, 10 ** rng.choice([4, size]) - 1)).zfill(size)
            elif name == "name":
                piece = rng.choice(people)
            elif name == "status":
                piece = rng.choice(["OK", "NO", "00", "01", ""])
            elif name == "ref":
                piece = "%04d" % rng.randint(0, 9999)
            else:
                piece = rng.choice(["", "", "CLOSED", "NO SUCH", "05"])
            row[first - 1:last] = list(piece[:size].ljust(size))
        line = "".join(row)
        out.append(line.rstrip() if rng.random() < (0.9 if kind == "short" else 0.4) else line)
        if rng.random() < 0.05:
            out.append("")
    out.append("T%04d" % count)
    end = rng.choice(["\n", "\n", "\r\n"])
    print(json.dumps({"text": end.join(out) + rng.choice(["", end]), "layout": rng.sample(layout, rng.randint(2, len(layout)))}))
