import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
ALL = {"invoice_no": ["Invoice No", "Inv. No."], "date": ["Date", "Invoice Date"], "order_no": ["PO No", "Order"], "buyer": ["Buyer", "Consignee"], "currency": ["Currency"], "total": ["Total", "Amount Due", "Grand Total"], "port": ["Port", "Port of loading"], "weight": ["Net Weight", "Net Wt."]}
VALUES = ["LX-20/4471", "4 May 2026", "Kutty & Sons", "USD", "12,400.00", "Mundra", "820 KGS", "Date of arrival: 9 May", "total", "श्री गणेश", "Ref: 71", "a:b", "TOTALS", "-", "Müller"]
print(t)


def say(x):
    return rng.choice([x, x, x.upper(), x.lower()])


for _ in range(t):
    fields = rng.sample(list(ALL), rng.randint(1, 8))
    labels = {f: ALL[f][:] for f in fields}
    names = [x for f in fields for x in ALL[f]]
    lines = []
    want = rng.randint(0, n)
    while len(lines) < want:
        x = rng.random()
        if x < (0.75 if kind == "boxes" else 0.35):
            top = low = ""
            for _ in range(rng.randint(1, 4)):
                a = say(rng.choice(names)) if rng.random() < 0.85 else rng.choice(VALUES)
                b = rng.choice(VALUES) if rng.random() < 0.7 else say(rng.choice(names)) if rng.random() < 0.3 else ""
                shift = rng.randint(0, 3)
                w = max(len(a), len(b) + shift) + rng.randint(2, 5)
                top += a.ljust(w)
                low += (" " * shift + b).ljust(w)
            lines.append(top[:100])
            if rng.random() < 0.9:
                lines.append(low[:100] if rng.random() < 0.5 else low.rstrip()[:100])
        elif x < 0.85:
            s = " " * rng.randint(0, 4)
            for _ in range(rng.randint(1, 3)):
                s += say(rng.choice(names)) + rng.choice([":", ":", " :", "  :"])
                if rng.random() < (0.35 if kind == "empty" else 0.75):
                    s += rng.choice(["", " ", "   "]) + rng.choice(VALUES)
                s += " " * rng.randint(1, 4)
            lines.append(s[:100])
        else:
            lines.append(rng.choice(["", "   ", "Luma Lighting Co.", rng.choice(names) + " " + rng.choice(VALUES), ": LX"]))
    print(json.dumps({"labels": labels, "lines": lines[:60]}, ensure_ascii=False))
