import json


def amount(orders, bill, known_on):
    chosen = None
    for o in sorted(orders, key=lambda o: o["from"] + o["signed"]):
        if o["from"] <= bill["read_on"] and (known_on is None or o["signed"] <= known_on):
            chosen = o
    if chosen is None:
        return None
    total, slabs = chosen["fixed"], list(chosen["slabs"])
    for unit in range(1, bill["units"] + 1):
        while slabs[0][0] is not None and unit > slabs[0][0]:
            slabs.pop(0)
        total += slabs[0][1]
    return total


for _ in range(int(input())):
    c = json.loads(input())
    out = []
    for b in c["bills"]:
        then, now = amount(c["orders"], b, b["printed_on"]), amount(c["orders"], b, None)
        out.append({"id": b["id"], "due": now - then if then == b["amount"] else "check"})
    print(json.dumps(out, sort_keys=True))
