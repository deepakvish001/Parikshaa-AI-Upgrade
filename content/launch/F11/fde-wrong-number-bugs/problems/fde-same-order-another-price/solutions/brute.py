import json


def day_number(day):
    # Zeller's rule: 0 is Saturday, 1 is Sunday.
    y, m, d = map(int, day.split("-"))
    if m < 3:
        y, m = y - 1, m + 12
    return (d + 13 * (m + 1) // 5 + y + y // 4 - y // 100 + y // 400) % 7


def night(case):
    asked, answers, out = [], [], []
    for order in case["orders"]:
        total, unpriced = 0, []
        for x in order["lines"]:
            question = [x["item"], x["size"], case["zones"][order["branch"]], day_number(order["day"]) < 2]
            if question not in asked:
                asked.append(question)
                found = [row[4] for row in case["book"] if row[:4] == question]
                answers.append(found[0] if found else None)
            price = answers[asked.index(question)]
            if price is None:
                unpriced.append(question[:2])
            else:
                total += price * x["qty"]
        out.append({"no": order["no"], "total": total, "unpriced": unpriced})
    return {"orders": out, "asked": len(asked)}


for _ in range(int(input())):
    print(json.dumps(night(json.loads(input())), sort_keys=True))
