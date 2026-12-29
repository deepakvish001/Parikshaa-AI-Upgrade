import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
FIRST = ["Lake", "Old", "Central", "Law", "River", "Museum", "North", "Fish", "Rose", "Fort", "Tram", "Zoë"]
SECOND = ["Gate", "Market", "Station", "College", "Road", "Park"]
BRIEF = {"Gate": "Gt", "Market": "Mkt", "Station": "stn", "College": "Clg", "Road": "Rd.", "Park": "Park"}


def cell(c):
    return '"' + c.replace('"', '""') + '"' if any(x in c for x in ';"\n') else c


def typed_place(p):
    a, b = p.split()
    return rng.choice([p, p, a + " " + BRIEF[b], b + ", " + a, "near " + p.lower(), a.upper() + "  " + b, a + ";" + b, "opp. " + a + "\n" + b])


def typed_permit(p):
    return "" if p is None else rng.choice([p, p, p.lower(), p.replace("-", " "), p.replace("-", "")])


def typed_day(d):
    y, m, dd = d.split("-")
    return rng.choice([dd + "/" + m + "/" + y, str(int(dd)) + "-" + str(int(m)) + "-" + y])


def some_day():
    return "%04d-%02d-%02d" % (rng.choice([2026, 2026, 2027, 2027, 2028]), rng.randint(1, 12), rng.randint(1, 28))


def office(n):
    """n records of the master list and the stands that go with them."""
    names = rng.sample([a + " " + b for a in FIRST for b in SECOND], n)
    permits = rng.sample(range(100, 999), n)
    codes = rng.sample(range(1, 200 if n > 9 else 30), n)
    master, stands = [], []
    for k in range(n):
        m = {"id": "M%02d" % (k + 1), "place": names[k], "permit": "CP-%d" % permits[k], "allowed": rng.randint(10, 40)}
        master.append(m)
        stands.append({"code": codes[k], "place": typed_place(names[k]), "permit": m["permit"], "till": some_day(), "cycles": rng.randint(0, m["allowed"])})
    return master, stands


def sheet(stands, titles=("Stand", "Place", "Permit", "Valid till", "Cycles")):
    out = ["Bicycle stands;weekly", ";".join(titles)]
    for s in stands:
        row = {"Stand": s.get("raw") or rng.choice(["%d", "%03d", "S-%03d", "s %d"]) % s["code"], "Place": s["place"], "Permit": typed_permit(s["permit"]), "Valid till": "" if s["permit"] is None else typed_day(s["till"]), "Cycles": str(s["cycles"])}
        out.append(";".join(cell(row[t]) for t in titles))
    out.append("Total" + ";" * (len(titles) - 1) + str(sum(s["cycles"] for s in stands if type(s["cycles"]) is int)))
    return "\n".join(out) + "\n"


seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = n if kind == "full" else rng.randint(1, n)
    master, stands = office(size)
    wild = {"clean": 0.05, "full": 0.12, "typo": 0.5, "none": 0.6, "twins": 0.1, "lost": 0.2}[kind]
    for s in stands:
        if rng.random() < wild:
            s["permit"] = None if kind == "none" else rng.choice([None, rng.choice(master)["permit"], "CP-%d" % rng.randint(100, 999)])
        if rng.random() < wild / 2:
            s["place"] = rng.choice([rng.choice(master)["place"], rng.choice(FIRST) + " " + rng.choice(SECOND), rng.choice(FIRST), "near the stand", s["place"] + " east"])
    if kind == "twins":
        for m in rng.sample(master, (size + 1) // 2):
            other = rng.choice(master)
            if rng.random() < 0.5:
                m["permit"] = other["permit"]
            else:
                m["place"] = rng.choice([other["place"], " ".join(reversed(other["place"].split()))])
        for s in stands:
            if rng.random() < 0.3:
                s["place"] = rng.choice(stands)["place"]
    if kind == "lost" or rng.random() < 0.3:
        stands = [s for s in stands if rng.random() < 0.6]
        master = [m for m in master if rng.random() < 0.6] or master[:1]
    rng.shuffle(stands)
    rng.shuffle(master)
    print(json.dumps({"export": sheet(stands), "master": master}).replace("  ", " \\u0020"))
