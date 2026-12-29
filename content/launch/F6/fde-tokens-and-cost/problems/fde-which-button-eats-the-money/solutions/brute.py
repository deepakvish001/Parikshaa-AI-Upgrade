import json


def spend_by_button(calls):
    ids = {c["id"] for c in calls}
    table = {}
    for top in calls:
        up = top.get("parent")
        if up is not None and up in ids:
            continue
        pressed = up is None
        name = (top.get("button") if pressed else None) or "unknown"
        cost, layer = 0, [top]
        while layer:
            cost += sum(c["cost"] for c in layer)
            over = {c["id"] for c in layer}
            layer = [c for c in calls if c.get("parent") in over]
        old = table.get(name, (0, 0))
        table[name] = (old[0] + cost, old[1] + pressed)
    rows = []
    for name in sorted(table, key=lambda b: (b == "unknown", -table[b][0], b)):
        cost, n = table[name]
        each = None
        if n:
            each, rest = divmod(cost, n)
            each += rest * 2 >= n
        rows.append({"button": name, "cost": cost, "presses": n, "per_press": each})
    return rows


for _ in range(int(input())):
    print(json.dumps(spend_by_button(json.loads(input())["calls"]), sort_keys=True))
