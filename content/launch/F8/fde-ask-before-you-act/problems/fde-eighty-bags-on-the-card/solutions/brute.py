import json


def same(a, b):
    if type(a) is not type(b):
        return False
    if isinstance(a, dict):
        return len(a) == len(b) and all(k in b and same(a[k], b[k]) for k in a)
    if isinstance(a, list):
        return len(a) == len(b) and all(same(x, y) for x, y in zip(a, b))
    return a == b


for _ in range(int(input())):
    case = json.loads(input())
    cards, out = dict(case["cards"]), []
    gone = []
    for call in case["calls"]:
        number = call["yes"]
        if number in gone:
            out.append({"run": False, "why": "used"})
            continue
        if number not in cards:
            out.append({"run": False, "why": "no yes"})
            continue
        card, fields = cards[number], []
        if card["tool"] != call["tool"]:
            fields.append("tool")
        for name in card["args"]:
            if name not in call["args"] or not same(card["args"][name], call["args"][name]):
                fields.append(name)
        for name in call["args"]:
            if name not in card["args"]:
                fields.append(name)
        if fields:
            out.append({"run": False, "why": "changed", "fields": sorted(fields)})
        else:
            gone.append(number)
            out.append({"run": True})
    print(json.dumps(out, sort_keys=True))
