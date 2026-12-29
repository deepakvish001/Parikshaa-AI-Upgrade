import json


def spend_by_button(calls):
    by_id = {c["id"]: c for c in calls}
    button = {}
    for c in calls:
        path, at = [], c["id"]
        while at in by_id and at not in button:
            path.append(at)
            up = by_id[at].get("parent")
            if up is None or by_id[at].get("button"):
                button[at] = by_id[at].get("button") or "unknown"
                break
            at = up
        found = button.get(at, "unknown")
        for i in path:
            button[i] = found
    cost, presses = {}, {}
    for c in calls:
        name = button[c["id"]]
        cost[name] = cost.get(name, 0) + c["cost"]
        presses[name] = presses.get(name, 0) + (c.get("parent") is None)
    rows = []
    for name in sorted(cost, key=lambda b: (b == "unknown", -cost[b], b)):
        n = presses[name]
        each = (2 * cost[name] + n) // (2 * n) if n else None
        rows.append({"button": name, "cost": cost[name], "presses": n, "per_press": each})
    return rows


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(spend_by_button(case["calls"]), sort_keys=True))


main()
