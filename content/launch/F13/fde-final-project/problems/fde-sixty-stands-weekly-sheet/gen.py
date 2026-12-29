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
    titles = ["Stand", "Place", "Permit", "Valid till", "Cycles", "Phone"]
    if rng.random() < 0.5:
        rng.shuffle(titles)
    head = ";".join(rng.choice([str, str.upper])(x) for x in titles)
    size = n if kind == "full" else rng.randint(0, n)
    codes = [rng.randint(0, 6 if n < 10 else 80) for _ in range(size)] if kind != "full" else rng.sample(range(1, 400), size)
    out = [rng.choice(["Weekly sheet", "Printed 05/11/2026;by Meenal", "", "Stand list of the office"]) for _ in range(rng.randint(0, 2))] + [head]
    for code in codes:
        row = {
            "Stand": rng.choice(["%d", "%03d", "S-%03d", "s%d", "S %d", " s-%02d "]) % code,
            "Place": typed_place(rng.choice(FIRST) + " " + rng.choice(SECOND)) if rng.random() < 0.8 else rng.choice(['The "Clock" gate', "Ground; west side", "", "Total Mart"]),
            "Permit": rng.choice(["CP-%d", "cp %d", "CP%d", " cp-%d"]) % rng.randint(100, 999),
            "Valid till": typed_day(some_day()),
            "Cycles": str(rng.randint(0, 45)),
            "Phone": rng.choice(["", "2255", "office; 12"]),
        }
        wild = {"clean": 0.05, "mix": 0.3, "bad": 0.7, "none": 0.3, "full": 0.15}[kind]
        if rng.random() < wild:
            row["Stand"] = rng.choice(["", "S--4", "1204", "7A", "gate 3", "-7", row["Stand"]])
        if rng.random() < wild:
            row["Permit"] = rng.choice(["CP-12", "CP--114", "PC-114", "CP-1144", "applied", row["Permit"]])
        if rng.random() < wild:
            row["Valid till"] = rng.choice(["", "31/02/2027", "29/02/2028", "29-02-2027", "2027-03-31", "31.03.2027", "04/2027", "31/11/2026", "1/1/27"])
        if rng.random() < wild:
            row["Cycles"] = rng.choice(["", "-", "24 nos", "twelve", "-3", "12.5", " 9 ", "0"])
        if rng.random() < (0.6 if kind == "none" else 0.12):
            row["Permit"] = rng.choice(["", "-", " - "])
            row["Valid till"] = rng.choice(["", "-", "applied", row["Valid till"]])
        line = ";".join(cell(row[x]) for x in titles)
        if rng.random() < 0.2:
            line = line.rstrip(";")
        out.append(line)
        if rng.random() < 0.15:
            out.append(rng.choice(["", ";;;;;", head, "\n" + head]))
    if rng.random() < 0.7:
        total = {"Stand": rng.choice(["Total", "TOTAL:", "total cycles"]), "Cycles": "412"}
        out.append(";".join(total.get(x, "") for x in titles))
    print(json.dumps({"export": "\n".join(out) + rng.choice(["", "\n"])}).replace("  ", " \\u0020"))
