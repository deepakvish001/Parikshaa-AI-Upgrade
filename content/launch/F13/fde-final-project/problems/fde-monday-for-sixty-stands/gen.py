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


def morning(stands, master, day, kind, most):
    """The agent's moves and the person's verdicts."""
    codes = ["S-%03d" % s["code"] for s in stands]
    now = {"S-%03d" % s["code"]: s["cycles"] for s in stands}
    room = {"S-%03d" % s["code"]: m["allowed"] for s, m in zip(stands, master)}
    moves, verdicts = [], []
    for _ in range(rng.randint(1, most)):
        x = rng.random()
        if x < 0.12:
            moves.append({"do": "look", "stand": rng.choice(codes + ["S-999"])})
        elif x < 0.17:
            moves.append({"do": rng.choice(["renew", "close", "delete"]), "stand": rng.choice(codes)})
        elif x < 0.2:
            moves.append({"do": "say", "text": rng.choice(["Moved.", "I could not move them.", "Bitte warten"])})
        elif x < (0.6 if kind == "again" else 0.35) and any(m["do"] == "move" for m in moves):
            moves.append(dict(rng.choice([m for m in moves if m["do"] == "move"])))
        else:
            a, b = rng.choice(codes), rng.choice(codes + ["S-999"] if rng.random() < 0.1 else codes)
            if a == b and rng.random() < 0.9:
                b = codes[(codes.index(a) + 1) % len(codes)]
            top = min(now.get(a, 5), room.get(b, 5) - now.get(b, 0))
            c = rng.choice([1, max(1, top), top + 1, rng.randint(0, 6), max(1, top // 2), max(1, top // 2)])
            if rng.random() < 0.05:
                c = rng.choice(["4", -2, None, 1.5])
            moves.append({"do": "move", "from": a, "to": b, "cycles": c})
        meanwhile = {}
        if rng.random() < (0.6 if kind == "busy" else 0.2):
            s = rng.choice(codes)
            meanwhile = {s: rng.choice([{"cycles": now[s]}, {"cycles": rng.randint(0, 9)}, {"open": False}, {"valid_till": some_day()}])}
        v = {"yes": rng.random() < (0.35 if kind == "again" else 0.75)}
        if meanwhile:
            v["meanwhile"] = meanwhile
        verdicts.append(v)
    return moves, verdicts


def near(day):
    """A date on the day, or a little before or after it."""
    from datetime import date, timedelta
    return (date.fromisoformat(day) + timedelta(days=rng.choice([-40, -1, 0, 1, 29, 30, 31, 200, 300, 400]))).isoformat()


seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = n if n >= 20 else rng.choice([5, 5, 10, rng.randint(1, n)])
    case = night(size, {"live": "calm", "edge": "calm", "stop": "calm", "wide": "calm"}.get(kind, kind))
    day = "2026-12-%02d" % rng.randint(1, 28)
    for table in (case["cards"], case["sent"]):
        for c in table.values():
            if c["valid_till"] and kind != "calm":
                c["valid_till"] = c["valid_till"].replace("2026", "2027")
    master, stands = office(size)
    risk = {"live": 0.02, "edge": 0.05, "stop": 0.02, "wide": rng.choice([0.01, 0.03, 0.06]), "calm": 0.05, "stormy": 0.05}[kind]
    case["cards"], case["sent"] = {}, {}
    if kind not in ("stormy", "calm") or rng.random() < 0.7:
        case["trouble"] = {}
    rows = []
    for s, m in zip(stands, master):
        code = "S-%03d" % s["code"]
        s["till"] = near(day) if rng.random() < risk * 3 else "2028-0%d-10" % rng.randint(1, 9)
        s["cycles"] = m["allowed"] + 1 if rng.random() < risk else m["allowed"] if rng.random() < 0.2 else s["cycles"]
        if rng.random() < risk / 2:
            s["permit"], s["place"] = None, m["place"]
        want = {"place": m["place"], "permit": s["permit"], "valid_till": None if s["permit"] is None else s["till"], "cycles": s["cycles"], "allowed": m["allowed"], "open": True}
        x = rng.random()
        if x < risk:
            continue
        if x < 2 * risk:
            s["place"], s["permit"] = rng.choice([m["place"].split()[0], "Nowhere"]), None
        elif x < 2.5 * risk:
            s["cycles"] = "?"
        elif x < 4 * risk:
            case["cards"][code] = {**want, "version": 2, **rng.choice([{"cycles": 1}, {"open": False}, {"place": m["place"] + " east"}])}
            if rng.random() < 0.5:
                case["sent"][code] = want
        elif kind in ("stormy", "calm") and x < 5 * risk:
            case["trouble"][code] = ["lost"] * rng.randint(3, 9)
        rows.append(s)
    case["export"], case["master"] = sheet(rows), master
    rules = paper()[:3]
    case["day"], case["rules"] = day, rules
    case["golden"] = golden_set(rules, [], rng.randint(1, 12), 0.99 if kind != "stop" else 0.8, kind != "stop" or rng.random() < 0.5) or [{"id": "G1", "kind": "refuse", "question": "What is it?", "want": None, "source": [], "replies": [{"text": "", "sources": []}]}]
    if kind == "edge" and rng.random() < 0.6:
        case["golden"] = golden_set(rules, [], rng.choice([14, 16, 20]), 0.99, True)[: rng.choice([10, 10, 11, 12])]
        answered = [g for g in case["golden"] if g["want"]]
        if answered:
            rng.choice(answered)["want"] = [["seven crores"]]
    case["moves"], case["verdicts"] = morning(rows, [m for s, m in zip(stands, master) if s in rows], day, "mix", 3) if len(rows) > 1 and all(type(s["cycles"]) is int for s in rows) else ([], [])
    log = []
    for _ in range(rng.randint(0, 3)):
        a, b, k = rng.randint(1, 30), rng.randint(31, 60), rng.randint(1, 4)
        lines = [["S-%03d" % a, 12, 12 - k], ["S-%03d" % b, 9, 9 + k]]
        yes = rng.random() < 0.8
        log.append({"ask": lines, "yes": yes})
        if yes:
            log += [{"write": s, "cycles": after} for s, _, after in lines]
    if kind == "stop" and log and rng.random() < 0.7:
        x = rng.randrange(len(log))
        last = log[x]
        if "write" in last:
            rng.choice([lambda: log.append(dict(last)), lambda: log.insert(0, log.pop(x)), lambda: last.update(cycles=last["cycles"] + 1)])()
        else:
            last["yes"] = False
    case["log"] = log
    print(json.dumps(case).replace("  ", " \\u0020"))
