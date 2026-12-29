import json


def without(item, names):
    return {k: v for k, v in item.items() if k not in names}


def gather(card, stores, names):
    his = [card]
    grew = True
    while grew:
        grew = False
        for p in stores["patients"]:
            to = p["merged_into"]
            if to is not None and (p["id"] in his) != (to in his):
                his.append(p["id"] if to in his else to)
                grew = True
    out = {"patients": [], "reports": [], "bills": [], "messages": [], "by_hand": []}
    for p in stores["patients"]:
        if p["id"] in his:
            out["patients"].append(without(p, names))
    for r in stores["reports"]:
        if r["patient"] in his:
            out["reports"].append(without(r, names))
    for b in stores["bills"]:
        copy = without(b, names)
        copy["lines"] = []
        copy["total"] = 0
        for x in b["lines"]:
            if x["patient"] in his:
                copy["lines"].append(without(x, names))
                copy["total"] += x["paise"]
        if copy["lines"]:
            out["bills"].append(copy)
    for m in stores["messages"]:
        if m["about"] is not None:
            if m["about"] in his:
                out["messages"].append(without(m, names))
            continue
        users = [p["id"] in his for p in stores["patients"] if p["phone"] is not None and p["phone"] == m["phone"]]
        if users and all(users):
            out["messages"].append(without(m, names))
        elif any(users):
            out["by_hand"].append(m["id"])
    return out


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(gather(c["card"], c["stores"], c["staff_only"]), sort_keys=True))
