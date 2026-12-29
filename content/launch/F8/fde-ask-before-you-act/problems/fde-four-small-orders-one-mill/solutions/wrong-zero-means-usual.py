import json


def who_decides(usual, limits, orders):
    spent, said = {}, []
    for order in orders:
        plain = sum(row["bags"] * row["rate"] for row in order["lines"]) + order.get("freight", 0)
        cost = plain + (2 * plain * order["gst"] + 100) // 200
        limit = limits.get(order["mill"]) or usual
        key = (order["mill"], order["day"])
        total = spent.get(key, 0) + cost
        if total <= limit:
            spent[key] = total
            said.append("agent")
        else:
            said.append("owner")
    return said


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(who_decides(case["usual"], case["limits"], case["orders"])))


main()
