import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
ALL = {"commercial_invoice": ["invoice", "commercial invoice", "tax invoice"], "proforma": ["proforma invoice", "pro forma invoice", "price offer"], "packing_list": ["packing list", "weight list", "packing note"], "bill_of_lading": ["bill of lading", "sea waybill"], "certificate": ["certificate of origin", "certificate"], "insurance": ["insurance policy", "marine cover"]}
BODY = ["as per invoice 4471", "Luma Lighting Co., 14 Dock Road", "goods invoiced in USD", "Total 40 cartons", "see packing list", "Ref: LX-20", "श्री गणेश ट्रेडर्स", "Page 2 of 3", "all invoices are payable in 30 days", "Müller & Söhne", "certificate no. 88 attached", "Shipper / Exporter"]
print(t)


def dress(p):
    x = rng.random()
    if x < 0.3:
        p = p.upper()
    elif x < 0.5:
        p = p.title()
    if rng.random() < 0.3:
        p = p.replace(" ", rng.choice(["  ", "-", " - ", "_"]))
    return rng.choice(["", "", "** ", "  "]) + p + rng.choice(["", "", ":", " (ORIGINAL)", " No. 71", "d" if kind == "letters" else "", "s" if kind == "letters" else ""])


for _ in range(t):
    names = list(ALL)
    rng.shuffle(names)
    names = names[:rng.randint(1, 6)] if rng.random() < 0.3 else names
    titles = {}
    for k in names:
        ph = ALL[k][:]
        rng.shuffle(ph)
        titles[k] = ph[:rng.randint(1, len(ph))] if rng.random() < 0.3 else ph
    every = [p for ps in ALL.values() for p in ps]
    pages = []
    for _ in range(rng.randint(0, n)):
        body = [rng.choice(BODY + ["", "  "]) for _ in range(rng.randint(0, 9))]
        if kind == "late":
            body = [rng.choice(["Ref: LX-20", "Total 40 cartons", ""]) for _ in range(rng.randint(2, 5))]
        x = rng.random()
        if x < 0.7:
            line = dress(rng.choice(every))
            if kind == "pair" or rng.random() < 0.2:
                line += rng.choice([" for ", " / ", " and "]) + dress(rng.choice(every))
            body.insert(rng.randint(0, min(len(body), 4 if kind == "late" else 2)), line[:80])
        pages.append(body[:12])
    print(json.dumps({"titles": titles, "pages": pages}, ensure_ascii=False))
