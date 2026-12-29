import json


def points_for(patient, customer, shop, rules):
    total = 0
    for field, pair in rules["points"].items():
        mine, theirs = patient.get(field), customer.get(field)
        if mine is None or theirs is None:
            continue
        if mine != theirs:
            total += pair[1]
            continue
        holders = 0
        for other in shop:
            if other.get(field) == mine:
                holders += 1
        if holders <= rules["common"]:
            total += pair[0]
    return total


for _ in range(int(input())):
    case = json.loads(input())
    shop, rules = case["shop"], case["rules"]
    for patient in case["patients"]:
        totals = [points_for(patient, c, shop, rules) for c in shop]
        sure = [i for i, x in enumerate(totals) if x >= rules["same_at"]]
        maybe = [i for i, x in enumerate(totals) if x >= rules["ask_at"]]
        if len(sure) == 1:
            verdict, places = "same", sure
        else:
            verdict, places = ("ask" if maybe else "new"), sorted(maybe, key=lambda i: (-totals[i], i))
        print(json.dumps({"patient": patient["id"], "verdict": verdict, "ids": [shop[i]["id"] for i in places], "best": max(totals)}, sort_keys=True))
