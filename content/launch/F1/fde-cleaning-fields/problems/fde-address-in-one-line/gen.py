import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
BOOK = {
    "302": ("Jaipur", "Rajasthan"), "324": ("Kota", "Rajasthan"), "110": ("New Delhi", "Delhi"), "411": ("Pune", "Maharashtra"),
    "560": ("Bengaluru", "Karnataka"), "160": ("Chandigarh", "Chandigarh"), "682": ("Kochi", "Kerala"), "605": ("Puducherry", "Puducherry"),
}
STREET = ["12", "Shop 4", "M.G. Road", "Nr. Bus Stand", "Jaipur Road", "Kota House", "Delhi Gate", "Plot 110045", "Flat 302", "H.No. 560-12", "Opp. City Park", "2nd  Floor", "Rue François", "Pune  Nagar", "Gali No. 7", "Pinto Lane", "Spin Mill"]


def dress(w):
    return rng.choice([w, w, w.upper(), w.lower()])


print(t)
for _ in range(t):
    keys = [k for k in BOOK if rng.random() < 0.8] or ["302"]
    book = {k: {"city": BOOK[k][0], "state": BOOK[k][1]} for k in keys}
    out = []
    for _ in range(rng.randint(1, n)):
        k = rng.choice(list(BOOK))
        city, state = BOOK[k]
        if rng.random() < (0.5 if kind == "clash" else 0.12):
            city, state = BOOK[rng.choice(list(BOOK))]
        parts = rng.sample(STREET, rng.randint(0, 3))
        if kind == "digits":
            parts.insert(0, rng.choice(["Plot 110045", "Khasra 411302", "Meter 302 110, Ward 5", "Unit 0411001"]))
        parts = [dress(p) for p in parts]
        if rng.random() < 0.9:
            parts.append(dress(city))
        r = rng.random()
        pin = k + rng.choice(["", "", " "]) + "%03d" % rng.randint(0, 999)
        if r < 0.1:
            pin = rng.choice(["", "03020", "3020011", "30 2001", "302  001"])
        word = rng.choice(["", "", "", "PIN ", "Pin: ", "pin code - ", "PINCODE:", "PIN Code "])
        if parts and parts[-1][-1].isdigit():
            pin = pin.replace(" ", "")
        if parts and rng.random() < 0.5:
            parts[-1] += rng.choice([" - ", " ", "-", " : "]) + word + pin
        else:
            parts.append(word + pin)
        if rng.random() < 0.6:
            if rng.random() < 0.25:
                parts[-1] += " " + dress(state)
            else:
                parts.append(dress(state))
        if rng.random() < (0.6 if kind == "digits" else 0.2):
            parts.append(rng.choice(["Ph 9829012345", "Mob. 98290 12345", "9829012345", "Tel 0141-2345678"]))
        line = "".join(p + rng.choice([", ", ",", " , ", ", "]) for p in parts)
        out.append(line.rstrip(", ") + rng.choice(["", "", ".", ","]))
    print(json.dumps({"book": book, "lines": out}, ensure_ascii=False))
