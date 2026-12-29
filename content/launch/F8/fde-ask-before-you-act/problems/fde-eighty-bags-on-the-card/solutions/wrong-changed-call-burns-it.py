import json


def gate(cards, calls):
    used, out = set(), []
    for call in calls:
        number = call["yes"]
        if number is None or number not in cards:
            out.append({"run": False, "why": "no yes"})
            continue
        if number in used:
            out.append({"run": False, "why": "used"})
            continue
        used.add(number)
        shown, sent = cards[number]["args"], call["args"]
        fields = []
        if cards[number]["tool"] != call["tool"]:
            fields.append("tool")
        for name in set(shown) | set(sent):
            if name not in shown or name not in sent or fixed(shown[name]) != fixed(sent[name]):
                fields.append(name)
        if fields:
            out.append({"run": False, "why": "changed", "fields": fields})
        else:
            used.add(number)
            out.append({"run": True})
    return out


def fixed(value):
    """One text for one JSON value, whatever the order of the keys."""
    return json.dumps(value, sort_keys=True)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = gate(case["cards"], case["calls"])
        for row in out:
            if "fields" in row:
                row["fields"] = sorted(row["fields"])
        print(json.dumps(out, sort_keys=True))


main()
