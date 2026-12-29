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


RULES = [
    "The permit paper must hang at the stand where riders can read it. The fine is 500 rupees.",
    "A permit is renewed 30 days before it ends. The renewal fee is 1200 rupees.",
    "No stand opens on the 2 days of the flood drill.",
    "A stand stays 3 metres away from a bus stop.",
    "Near a hospital keep 2 helmets free for nurses.",
    "Lights must burn from 6 to 10 in the evening. The fine is 250 rupees.",
    "A broken cycle leaves the pavement in 24 hours.",
    "Riders under 14 need a parent. A helmet is free.",
]


def small_office(n):
    master, stands = office(n)
    for s in stands:
        if rng.random() < 0.15:
            s["permit"], s["place"] = None, master[stands.index(s)]["place"]
    return master, stands


def paper():
    texts = rng.sample(RULES, rng.randint(1, 5))
    return [{"id": "R%d" % (k + 1), "text": x} for k, x in enumerate(texts)]


def card_line(s, m):
    permit = "no permit" if s["permit"] is None else "permit %s valid till %s" % (s["permit"], s["till"])
    code = "S-%03d" % s["code"]
    return {"id": code, "text": "Stand %s, %s: %s, %d cycles, %d allowed, open." % (code, m["place"], permit, s["cycles"], m["allowed"])}


def talk(rules, cards, kind):
    """A question, the passage that answers it, and what the model says when it says it right."""
    x = rng.random()
    if x < 0.1:
        return rng.choice(["Who won the match yesterday?", "Can you book me a train?", "What is it?", "How many are there?"]), None, None
    if x < 0.55 and cards:
        c = rng.choice(cards)
        n = int(c["id"][2:])
        name = rng.choice(["stand %d" % n, "S-%d" % n, c["id"], "stand %03d" % n, c["text"].split(", ")[1].split(":")[0]])
        ask = rng.choice(["How many cycles may %s keep?", "Till when is the permit of %s valid?", "Is %s open?", "%s", "What is allowed at %s, and what is the fine?"]) % name
        return ask, c, rng.choice(["It keeps %s and is allowed %s." % tuple(c["text"].split(", ")[-3:-1]), "See: " + c["text"].split(": ")[1]])
    r = rng.choice(rules)
    said = r["text"].replace(".", "").split()
    ask = " ".join(rng.sample(said, min(len(said), rng.randint(2, 5))))
    if rng.random() < 0.3 and cards:
        ask += " at stand %d" % int(rng.choice(cards)["id"][2:])
    if rng.random() < 0.15:
        ask = "What does %s say?" % r["id"]
    return ask + ("" if ask.endswith("?") else "?"), r, r["text"].split(". ")[-1]


def reply(right, p, everything, good):
    """A reply of the model, right as often as `good` says."""
    if p is None or rng.random() > good:
        q = rng.choice(everything)
        other = rng.choice(everything)
        return rng.choice([
            {"text": "", "sources": []},
            {"text": "Yes.", "sources": []},
            {"text": "", "sources": [q["id"]]},
            {"text": "It is allowed.", "sources": ["R99"]},
            {"text": "It is allowed.", "sources": [q["id"]]},
            {"text": q["text"], "sources": [other["id"]]},
            {"text": (right or "About") + " Pay 5%d rupees." % rng.randint(0, 9), "sources": [(p or q)["id"]]},
            {"text": right or q["text"], "sources": [(p or q)["id"], other["id"]]},
            {"text": "The fine is 50 rupees.", "sources": [q["id"], (p or q)["id"]]},
        ])
    extra = [rng.choice(everything)["id"]] if rng.random() < 0.15 else []
    return {"text": right, "sources": [p["id"]] + extra}


def golden_set(rules, cards, size, good, sure=False):
    everything = rules + cards
    golden, seen = [], set()
    for _ in range(size):
        ask, p, right = talk(rules, cards, "mix")
        if p is None or rng.random() < 0.12:
            ask, p, right = rng.choice(["What is the fine for a car?", "Which stand has 3 electric cycles?", "Is the fee less for students?", "Who won the match yesterday?", "May riders keep the helmet?", "Is a permit free for an old bus?"]), None, None
        if ask in seen:
            continue
        seen.add(ask)
        g = {"id": "G%d" % (len(golden) + 1), "kind": "refuse" if p is None else "rule" if p["id"][0] == "R" else "stand", "question": ask}
        if p is None:
            g["want"], g["source"] = None, []
        else:
            said = [w.strip(".,:") for w in right.split()]
            groups = [[w] + ([rng.choice(["none", "nothing"])] if rng.random() < 0.3 else []) for w in rng.sample(said, min(len(said), rng.randint(1, 2)))]
            if rng.random() < (0 if sure else 0.1):
                groups[0] = [groups[0][0][:1] + "0"]
            for group in groups:
                rng.shuffle(group)
            g["want"] = [[rng.choice([w, w.upper()]) for w in group] for group in groups]
            g["source"] = [p["id"] if sure or rng.random() < 0.9 else rng.choice(everything)["id"]] + ([rng.choice(everything)["id"]] if rng.random() < 0.2 else [])
        steady = rng.random() < 0.6
        if p is None:
            q = rng.choice(everything)
            some = [{"text": "", "sources": []}] * 4 + [{"text": q["text"], "sources": [q["id"]]}, {"text": "That is not in the rules.", "sources": [q["id"]]}]
            g["replies"] = [rng.choice(some[:4] if sure and rng.random() < 0.8 else some) for _ in range(rng.choice([1, 1, 4, 6]))]
        else:
            g["replies"] = [reply(right, p, everything, good if not steady or p is None else 1.0) for _ in range(1 if steady else rng.randint(2, 6))]
        golden.append(g)
    return golden


seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    master, stands = small_office(rng.randint(1, 4))
    rules = paper()
    cards = [card_line(s, m) for s, m in zip(stands, master)]
    good = {"mix": 0.7, "good": 0.97, "wild": 0.4}[kind]
    golden = golden_set(rules, cards, n if n >= 40 else rng.randint(1, n), good)
    before = {g["id"]: rng.random() < 0.7 for g in golden if rng.random() < 0.8}
    if rng.random() < 0.3:
        before["G77"] = True
    print(json.dumps({"export": sheet(stands), "master": master, "rules": rules, "golden": golden, "before": before}).replace("  ", " \\u0020"))
