import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIRST = ["Sita", "Asha", "Ramu", "Imran", "Zo\u00eb", "Lata", "Ganpat"]
LAST = ["Bai", "Rao", "Jadhav", "Shaikh", "D'Souza"]
CAMPS = ["Satara", "Karad", "Wai Phata"]


def case_of(s):
    return rng.choice([s, s, s.lower(), s.upper(), s.title()])


def spaced(s):
    s = s.replace(" ", rng.choice([" ", " ", "  ", "\t", " \t "]))
    return rng.choice(["", "", " ", "\t"]) + s + rng.choice(["", "", " ", "  "])


def phone_of(p):
    way = rng.choice(["91", "0", "plain"]) if kind == "country" else rng.choice(["plain", "plain", "number", "gap", "dash", "91", "0"])
    return {"plain": p, "number": int(p), "gap": p[:5] + " " + p[5:], "dash": "(" + p[:3] + ")-" + p[3:], "91": "+91 " + p[:5] + "-" + p[5:], "0": "0" + p}[way]


print(t)
for _ in range(t):
    people = []
    for _ in range(rng.randint(1, 4 if n < 40 else 30)):
        p = str(rng.randint(6, 9)) + "".join(rng.choice("0123456789") for _ in range(9))
        people.append((rng.choice(FIRST) + " " + rng.choice(LAST), p, rng.choice(CAMPS)))
    people.append((people[0][0], people[-1][1], people[0][2]))
    rows = []
    for _ in range(rng.randint(0, n)):
        if rows and rng.random() < (0.6 if kind == "pasted" else 0.25):
            rows.append(dict(rng.choice(rows)))
            continue
        name, p, camp = rng.choice(people)
        ph = phone_of(p)
        if rng.random() < (0.6 if kind == "nophone" else 0.1):
            ph = rng.choice([None, "", "NA", "982001", 98200123, "-"])
        nm = spaced(case_of(name))
        if rng.random() < (0.25 if kind == "nophone" else 0.04):
            nm = rng.choice([None, "", " "])
        rows.append({"name": nm, "phone": ph, "camp": spaced(case_of(camp))})
    print(json.dumps({"rows": rows}).replace("  ", " \\u0020"))
