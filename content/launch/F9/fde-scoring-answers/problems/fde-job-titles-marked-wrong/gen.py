import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TITLES = ["Staff Nurse", "Office Assistant", "C++ trainer", "C trainer", "C# trainer", "Lab Technician", "X-Ray Technician", "Staff Nurse Trainee", "Sr. Staff Nurse", "B.Sc. Nursing Tutor", "BSc Nursing Tutor", "Ward In-charge", "Oﬃce Assistant", "Aide-soignée", "O.T. Nurse", "Nurse"]


def dirty(s, much):
    if rng.random() < much:
        s = rng.choice([s.upper(), s.lower(), s.title(), s])
    if rng.random() < much:
        s = s.replace(" ", rng.choice(["  ", "\t", "\n", "\u00a0", " \n "]), 1)
    if rng.random() < much:
        s = s + rng.choice([".", ",", " .", ";", ": ", "  ", ".,"])
    if rng.random() < much / 2:
        s = rng.choice([" ", "\t", "\u00a0"]) + s
    if rng.random() < much / 2:
        s = s.replace("ffi", "ﬃ").replace("fi", "ﬁ")
    return s


print(t)
for _ in range(t):
    out = []
    for i in rng.sample(range(1, 10000), rng.randint(0 if kind != "full" else n, n)):
        acc = [dirty(x, 0.2) for x in rng.sample(TITLES, rng.randint(1, 3))]
        r = rng.random()
        if kind == "blank" and r < 0.6 or r < 0.12:
            acc = []
        roll = rng.random()
        if acc and roll < (0.85 if kind == "clean" else 0.6):
            read = dirty(rng.choice(acc), rng.choice([0, 0.4, 0.8]))
        elif roll < 0.8 and kind != "blank":
            read = dirty(rng.choice(TITLES), 0.4)
            if kind == "near" and acc:
                base = " ".join(acc[0].split()).rstrip(" .,;:")
                read = rng.choice([base + " Trainee", "Senior " + base, base.replace(".", "").replace("+", ""), base.replace("-", " "), base[:-1] or "x"])
        else:
            read = rng.choice([None, "", "  ", ".", " . ", "\n", "Nurse"])
        out.append({"id": i, "read": read, "accepted": acc})
    print(json.dumps({"answers": out}).replace("  ", " \\u0020"))
