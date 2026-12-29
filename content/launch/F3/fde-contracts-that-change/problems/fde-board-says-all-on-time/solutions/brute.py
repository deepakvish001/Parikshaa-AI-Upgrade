import json


def moment(wagons):
    r = {"on_time": 0, "late": 0, "not_told": 0, "average": None, "tonnes": 0}
    minutes = 0
    for w in wagons:
        if "late_min" not in w or w["late_min"] is None:
            r["not_told"] += 1
        else:
            minutes += w["late_min"]
            r["late" if w["late_min"] >= 16 else "on_time"] += 1
        if w.get("tonnes") is None:
            r["tonnes"] = None
        elif r["tonnes"] is not None:
            r["tonnes"] += w["tonnes"]
    known = r["on_time"] + r["late"]
    if known:
        whole, rest = divmod(minutes, known)
        r["average"] = whole + (1 if rest * 2 >= known else 0)
    return r


for _ in range(int(input())):
    print(json.dumps(moment(json.loads(input())), sort_keys=True))
