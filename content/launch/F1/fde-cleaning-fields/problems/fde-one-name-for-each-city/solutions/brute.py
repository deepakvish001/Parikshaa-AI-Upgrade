import json
import re


def same(a, b):
    a, b = (re.sub(r"[^a-z0-9]", "", x.lower().replace("&", "and")) for x in (a, b))
    return a == b


def one(row, book):
    state = None
    for name, others in book["states"].items():
        for spelling in others + [name]:
            if row["state"].strip() and same(spelling, row["state"]):
                state = name
    fits, last = 0, None
    for c in book["cities"]:
        if state is not None and c["state"] != state:
            continue
        hit = False
        for spelling in c["also"] + [c["name"]]:
            hit = hit or same(spelling, row["city"])
        if hit:
            fits, last = fits + 1, c
    if fits != 1:
        return {"city": None, "state": state}
    return {"city": last["name"], "state": last["state"]}


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps({"places": [one(r, case["book"]) for r in case["rows"]]}, sort_keys=True))
