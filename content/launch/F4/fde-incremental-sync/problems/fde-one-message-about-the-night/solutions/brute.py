import json


def night(case):
    said = []
    for lot in case["read"]:
        found = "unanswered", None
        for a in reversed(case["answers"]):
            if a["lot"] == lot:
                found = a["did"], a.get("why")
                break
        said.append((lot, found[0], found[1]))
    out = {"read": len(said)}
    for word in ["added", "updated", "same", "refused", "unanswered"]:
        out[word] = len([1 for s in said if s[1] == word])
    refused = [(w if w else "no reason given", lot) for lot, did, w in said if did == "refused"]
    table = []
    for why in sorted(set(w for w, _ in refused)):
        lots = [lot for w, lot in refused if w == why]
        table.append([why, len(lots), lots[:3]])
    table.sort(key=lambda row: row[1], reverse=True)
    out["reasons"] = table
    arrived = out["read"] - out["refused"] - out["unanswered"]
    if out["read"] == 0:
        out["verdict"] = "nothing read"
    elif arrived == 0:
        out["verdict"] = "stopped"
    else:
        out["verdict"] = "good" if arrived == out["read"] else "look"
    return out


for _ in range(int(input())):
    print(json.dumps(night(json.loads(input())), sort_keys=True))
