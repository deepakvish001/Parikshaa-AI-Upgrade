import datetime
import json


class PriceBook:
    """Head office's side: it knows the prices and counts the questions."""

    def __init__(self, rows):
        self.rows = {(item, size, zone, weekend): price for item, size, zone, weekend, price in rows}
        self.asked = 0

    def price(self, item, size, zone, weekend):
        self.asked += 1
        return self.rows.get((item, size, zone, weekend))


def is_weekend(day):
    """True for a Saturday or a Sunday. This helper is right."""
    return datetime.date.fromisoformat(day).weekday() >= 5


def price_orders(orders, zones, book):
    known = {}
    priced = []
    for order in orders:
        zone = zones[order["branch"]]
        weekend = is_weekend(order["day"])
        total, unpriced = 0, []
        for line in order["lines"]:
            key = (line["item"], line["size"], order["branch"], order["day"])
            if key not in known:
                known[key] = book.price(line["item"], line["size"], zone, weekend)
            if known[key] is None:
                unpriced.append([line["item"], line["size"]])
            else:
                total += line["qty"] * known[key]
        priced.append({"no": order["no"], "total": total, "unpriced": unpriced})
    return priced


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        book = PriceBook(case["book"])
        orders = price_orders(case["orders"], case["zones"], book)
        print(json.dumps({"orders": orders, "asked": book.asked}, sort_keys=True))


main()
