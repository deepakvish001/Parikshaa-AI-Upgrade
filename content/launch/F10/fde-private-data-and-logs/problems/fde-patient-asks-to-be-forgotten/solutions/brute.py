import json
from datetime import date, timedelta


def night(stores, order, copies, patient, today, limits):
    fate, work = {}, 0
    changed = True
    while changed:
        changed = False
        for s in order:
            sources = [a for a, b in copies if b == s]
            if s in fate or any(a not in fate for a in sources):
                continue
            changed = True
            if any(fate[a] != "clean" for a in sources):
                fate[s] = "waiting"
                continue
            shown = [r for r in stores[s] if patient in r["people"]]
            can = limits.get(s, 10 ** 6) - 1
            todo = shown[:max(0, can)]
            gone = []
            for r in todo:
                if len(set(r["people"])) > 1 or (r["keep_until"] or "") >= today:
                    r["people"] = [p for p in r["people"] if p != patient]
                else:
                    gone.append(r["id"])
            work += len(todo)
            stores[s] = [r for r in stores[s] if r["id"] not in gone]
            fate[s] = "clean" if can >= 0 and len(todo) == len(shown) else "busy"
    return fate, work


for _ in range(int(input())):
    c = json.loads(input())
    stores = {name: records for name, records in c["stores"]}
    order = [name for name, _ in c["stores"]]
    report, work, back = [], 0, 0
    for k in range(c["nights"]):
        today = str(date.fromisoformat(c["today"]) + timedelta(days=k))
        limits = {b["store"]: b["after"] for b in c["busy"] if b["night"] == k + 1}
        fate, done = night(stores, order, c["copies"], c["patient"], today, limits)
        work += done
        report.append({w: sorted(s for s in order if fate[s] == w) for w in ("clean", "busy", "waiting")})
        for a, b in c["copies"]:
            for r in stores[a]:
                if c["patient"] not in r["people"]:
                    continue
                at = [i for i, q in enumerate(stores[b]) if q["id"] == r["id"]]
                if at and c["patient"] in stores[b][at[0]]["people"]:
                    continue
                fresh = dict(r, people=list(r["people"]))
                back += 1
                if at:
                    stores[b][at[0]] = fresh
                else:
                    stores[b].append(fresh)
        if not report[-1]["busy"] and not report[-1]["waiting"]:
            break
    left = {s: sorted([r["id"], sorted(r["people"])] for r in stores[s]) for s in order}
    print(json.dumps({"nights": report, "work": work, "came_back": back, "left": left}, sort_keys=True))
