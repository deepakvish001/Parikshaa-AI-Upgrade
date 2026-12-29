import json


def night(case):
    seen = [(e["wagon"], e["status"].strip().upper()) for e in case["events"]]
    known = case["lanes"]
    out = {}
    for wagon in {w for w, _ in seen}:
        last = next(s for w, s in reversed(seen) if w == wagon)
        out[wagon] = known[last] if last in known else "ask"
    strange = [s for _, s in seen if s not in known]
    new = []
    for i, word in enumerate(strange):
        if word in strange[:i]:
            continue
        who = [w for w, s in seen if s == word]
        new.append({"status": word, "wagons": len(set(who)), "first": who[0]})
    return {"lanes": out, "new": new}


for _ in range(int(input())):
    print(json.dumps(night(json.loads(input())), sort_keys=True))
