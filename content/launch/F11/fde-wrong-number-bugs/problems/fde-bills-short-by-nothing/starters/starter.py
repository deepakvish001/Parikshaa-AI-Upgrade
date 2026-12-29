import json


def money(text):
    return float(text.replace(",", ""))
def close_day(bills):
    due_all, paid_all, by, still_open = 0, 0, {}, []
    for bill in bills:
        due = 0
        for line in bill["lines"]:
            due += round(money(line["qty"]) * money(line["rate"]), 2)
        paid = 0
        for p in bill["paid"]:
            paid += money(p["amount"])
            by[p["by"]] = by.get(p["by"], 0) + money(p["amount"])
        if bill["paid"] and all(p["by"] == "cash" for p in bill["paid"]):
            due = int(due + 0.5)
        if paid != due:
            still_open.append({"no": bill["no"], "short": int((due - paid) * 100)})
        due_all += due
        paid_all += paid
    return {
        "due": int(due_all * 100),
        "paid": int(paid_all * 100),
        "by": {way: int(total * 100) for way, total in by.items()},
        "open": still_open,
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(close_day(case["bills"]), sort_keys=True))


main()
