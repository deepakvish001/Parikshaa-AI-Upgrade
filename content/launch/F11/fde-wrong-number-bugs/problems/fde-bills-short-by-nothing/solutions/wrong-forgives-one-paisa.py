import json


from decimal import Decimal


def half_up(x, d):
    return (2 * x + d) // (2 * d)


def whole(text, places):
    """The number in the text times 10 ** places, without a float on the way."""
    return int(Decimal(text.replace(",", "")).scaleb(places))


def close_day(bills):
    due_all, paid_all, by, still_open = 0, 0, {}, []
    for bill in bills:
        due = 0
        for line in bill["lines"]:
            due += half_up(whole(line["qty"], 3) * whole(line["rate"], 2), 1000)
        paid = 0
        for p in bill["paid"]:
            amount = whole(p["amount"], 2)
            paid += amount
            by[p["by"]] = by.get(p["by"], 0) + amount
        if bill["paid"] and all(p["by"] == "cash" for p in bill["paid"]):
            due = 100 * half_up(due, 100)
        if abs(paid - due) > 1:
            still_open.append({"no": bill["no"], "short": due - paid})
        due_all += due
        paid_all += paid
    return {"due": due_all, "paid": paid_all, "by": by, "open": still_open}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(close_day(case["bills"]), sort_keys=True))


main()
