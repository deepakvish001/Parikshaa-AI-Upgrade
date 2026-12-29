import json


def bill_from(welcome, who, mine):
    items = [x[0] for x in welcome]
    qty = {x[0]: x[1] for x in welcome}
    price = {x[0]: x[2] for x in welcome}
    paid = 0
    for e in mine:
        if e[0] == "pay":
            paid += e[2]
        elif e[0] == "add":
            if e[2] not in qty:
                items.append(e[2])
                qty[e[2]], price[e[2]] = 0, e[4]
            qty[e[2]] += e[3]
        elif e[0] == "change" and e[2] in qty:
            qty[e[2]] = e[3]
            if e[3] == 0:
                items.remove(e[2])
                del qty[e[2]]
    total = sum(qty[i] * price[i] for i in items)
    return {"who": who, "lines": [[i, qty[i], price[i]] for i in items], "total": total, "paid": paid, "due": total - paid}


for _ in range(int(input())):
    case = json.loads(input())
    events = case["events"]
    events += [["bill", e[1]] for e in events if e[0] == "open"]
    out = []
    for at, e in enumerate(events):
        if e[0] == "bill":
            start = max(i for i in range(at) if events[i][1] == e[1] and events[i][0] in ("open", "bill"))
            out.append(bill_from(case["welcome"], e[1], [x for x in events[start + 1:at] if x[1] == e[1]]))
    print(json.dumps(out, sort_keys=True))
