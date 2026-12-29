import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SHOPS = ["S1", "S-1", "S", "S-1-2", "s1", "SR-9"]
ORDERS = ["A-17", "17", "1-2", "2", "1042", "0042", "42", "घर-12", "दुकान 7", "B 9", "1", "2-1", "11"]


def typed(o):
    x = rng.random()
    if x < 0.2 and o.isdigit() and o[0] != "0":
        return int(o)
    if x < 0.4:
        return o.lower()
    if x < 0.55:
        return " " + o
    if x < 0.7:
        return o.replace("-", " - ")
    if x < 0.8:
        return o + " "
    return o


print(t)
for _ in range(t):
    day = []
    few = rng.sample(ORDERS, 3)
    for i in range(rng.randint(0, n)):
        if day and rng.random() < (0.5 if kind == "again" else 0.25):
            r = dict(rng.choice(day))
            r["try"] = r.get("try", 1) + 1
            if rng.random() < 0.3:
                r["order"] = typed(str(r["order"]).strip().replace(" - ", "-").upper())
            if rng.random() < 0.25:
                r["round"] = (r.get("round") or 1) + 1
        else:
            order = rng.choice(few if kind != "long" else ORDERS)
            if kind == "long":
                order = order + "-" + "9" * rng.randint(50, 150) + str(rng.randint(1, 3))
            r = {"shop": rng.choice(SHOPS), "order": typed(order), "try": 1}
            for f in ("parcel", "round"):
                x = rng.random()
                if x < 0.5:
                    r[f] = rng.choice([1, 1, 2, 3, 12]) if f == "parcel" else rng.choice([1, 1, 1, 2])
                elif x < 0.65:
                    r[f] = None
        r["sent_at"] = "20:%02d:%02d" % (i // 60, i % 60)
        if rng.random() < 0.3:
            r["clerk"] = rng.choice(["Meena", "Ravi"])
        if rng.random() < 0.2:
            r["address"] = rng.choice(["12 Lake Road", "7 Hill Street"])
        day.append(r)
    print(json.dumps(day, ensure_ascii=False))
