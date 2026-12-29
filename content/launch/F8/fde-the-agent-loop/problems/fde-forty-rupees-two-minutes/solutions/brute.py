import json

for _ in range(int(input())):
    case = json.loads(input())
    done, left, end = [], [], case["closing"]
    for s in case["steps"]:
        paid = sum(d["most_paise"] if d["paise"] is None else d["paise"] for d in done)
        clock = case["start"] + sum(d["seconds"] for d in done)
        why = []
        if case["budget"] - paid - end["most_paise"] < s["most_paise"]:
            why.append("money")
        if case["deadline"] - clock - end["most_seconds"] < s["most_seconds"]:
            why.append("time")
        if why:
            left.append({"name": s["name"], "for": why})
        else:
            done.append(s)
    spent = sum(d["most_paise"] if d["paise"] is None else d["paise"] for d in done)
    clock = case["start"] + sum(d["seconds"] for d in done)
    print(json.dumps({"did": [d["name"] for d in done], "closed": [clock], "returned": {"spent": spent, "left_out": left}}, sort_keys=True))
