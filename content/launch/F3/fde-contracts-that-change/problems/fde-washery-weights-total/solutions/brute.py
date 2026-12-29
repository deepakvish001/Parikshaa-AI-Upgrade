import json
import re

GOOD = re.compile(r"[0-9]+")


def night(case):
    readable, unread = [], []
    for w in case["wagons"]:
        kg = w.get("kg")
        shown = json.dumps(kg) if type(kg) is int else kg.strip().replace(",", "") if type(kg) is str else ""
        if GOOD.fullmatch(shown):
            readable.append((int(shown), w["no"]))
        else:
            unread.append(w["no"])
    over = sorted(no for kg, no in readable if kg > case["limit"])
    return {"total": sum(kg for kg, _ in readable), "over": over, "unread": sorted(unread)}


for _ in range(int(input())):
    print(json.dumps(night(json.loads(input())), sort_keys=True))
