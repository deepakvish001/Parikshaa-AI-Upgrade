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


def night(n, kind):
    """One evening: the export, the master list, what was sent before, the cards, and what goes wrong."""
    master, stands = office(n)
    of_id = {m["id"]: m for m in master}
    cards, sent, trouble = {}, {}, {}
    calm = kind in ("calm", "live")
    for k, s in enumerate(stands):
        m = master[k]
        want = {"place": m["place"], "permit": s["permit"], "valid_till": s["till"], "cycles": s["cycles"], "allowed": m["allowed"], "open": True}
        code = "S-%03d" % s["code"]
        x = rng.random()
        if x < 0.2:
            continue
        base, card = dict(want), dict(want)
        for f, other in (("cycles", lambda: rng.randint(0, 9)), ("valid_till", some_day), ("place", lambda: m["place"] + " east"), ("open", lambda: False), ("allowed", lambda: rng.randint(10, 40))):
            y = rng.random()
            if y < (0.1 if calm else 0.25):
                base[f] = card[f] = other()
            elif y < (0.12 if calm else 0.4):
                card[f] = other()
            elif y < (0.13 if calm else 0.5):
                base[f], card[f] = other(), other()
        card["version"] = rng.randint(1, 9)
        if x < 0.3 and not calm:
            cards[code] = card
            continue
        sent[code] = base
        if x < 0.95 or calm:
            cards[code] = card
    troubled = 0.1 if calm else 0.7 if kind == "stormy" else 0.3
    for s in stands:
        if rng.random() < troubled:
            one = lambda: rng.choice(["lost", "late", "late", {"cycles": rng.randint(0, 9)}, {"place": "moved to the west side"}, "ok"])
            trouble["S-%03d" % s["code"]] = [rng.choice(["lost", {"cycles": rng.randint(0, 9)}]) for _ in range(rng.randint(3, 5))] if rng.random() < 0.25 else [one() for _ in range(rng.randint(1, 3))]
    free = [c for c in range(200, 260)]
    for _ in range(rng.choice([0, 1, 1, 2]) if kind == "gone" else rng.choice([0, 0, 0, 1])):
        code = "S-%03d" % free.pop(rng.randrange(len(free)))
        sent[code] = {"place": "Old Depot", "permit": None, "valid_till": None, "cycles": 3, "allowed": 12, "open": True}
        if rng.random() < 0.9:
            cards[code] = {**sent[code], "version": rng.randint(1, 5), "open": rng.random() < 0.8, "cycles": rng.randint(0, 5)}
        if rng.random() < 0.5 and not calm:
            trouble[code] = [rng.choice(["lost", "late", {"cycles": 1}]) for _ in range(rng.randint(1, 4))]
    gone = 0.25 if kind == "short" else 0.03
    keep = []
    for s in stands:
        if rng.random() < gone:
            continue
        x = rng.random()
        if x < (0.3 if kind == "dirty" else 0.03):
            s["cycles"] = "?"
        elif x < (0.36 if kind == "dirty" else 0.04):
            s["raw"], s["cycles"] = "??", 5
        elif x < (0.45 if kind == "dirty" else 0.06):
            s["place"], s["permit"] = "Nowhere", None
        keep.append(s)
    return {"export": sheet(keep), "master": master, "sent": sent, "cards": cards, "trouble": trouble}


seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    print(json.dumps(night(n if n >= 40 else rng.randint(1, n), kind)).replace("  ", " \\u0020"))
