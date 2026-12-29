import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
people = ["Asha", "Bhola Yadav", "Totaram", "Meena Devi", "Jos\u00e9", "Suresh K", "Member Singh", "Zo\u00eb"]
notes = ["", "", "ok", "Total 2 cans", "late", "Total", "see Member list"]
print(t)
for _ in range(t):
    header = ["Member", "Name", "Litres"] + [c for c in ["Fat", "Note"] if rng.random() < 0.6 or (kind == "words" and c == "Note")]
    titles = 2 if kind == "third" else rng.randint(0, 6)
    out = [rng.choice(["Rampur Milk Centre", "Morning, 12 Nov 2026", "", "Members of the centre", "Phone, 0", "Total sheets: 1", "Total, 1", ",,"]) for _ in range(titles)]
    if kind != "none" or rng.random() < 0.5:
        out.append(rng.choice([",", " , ", ", "]).join(header))
    litres = 0
    for _ in range(rng.randint(0, n)):
        if rng.random() < (0.5 if kind == "commas" else 0.2):
            out.append(rng.choice(["", "  ", "," * (len(header) - 1), " , " + "," * (len(header) - 2)]))
        lit = rng.randint(0, 12)
        litres += lit
        cell = {"Member": rng.choice([str(rng.randint(100, 130))] * 6 + [""]), "Name": rng.choice(people), "Litres": str(lit), "Fat": "%d.%d" % (rng.randint(3, 6), rng.randint(0, 9)), "Note": rng.choice(notes)}
        row = [cell[c] for c in header]
        if rng.random() < 0.25:
            row = row[: rng.randint(2, len(row))]
        out.append(rng.choice([",", ",", " , "]).join(row))
    if rng.random() < 0.75 or kind == "third":
        out.append("Total,," + str(litres))
        if rng.random() < 0.7:
            out += rng.choice([["Checked by: Suresh"], ["", "Signature, Suresh"], ["Member, sign here"], ["118,Late can,3"]])
    print(json.dumps({"text": "\n".join(out) + rng.choice(["", "\n"])}))
