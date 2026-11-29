import sys


class Item:
    def __init__(self, name, price, qty):
        self.name = name
        self.price = price
        self.qty = qty


def bill_total(bill):
    total = 0
    for it in bill:
        total += it.price * it.qty
    return total


# Wrong: compares only the price, not price * qty, so a costly item bought once
# beats a cheap item bought many times even when the cheap line costs more.
def biggest_line_index(bill):
    best = 0
    for i in range(1, len(bill)):
        if bill[i].price > bill[best].price:
            best = i
    return best


data = sys.stdin.read().split()
n = int(data[0])
bill = [Item(data[1 + 3 * k], int(data[2 + 3 * k]), int(data[3 + 3 * k])) for k in range(n)]
print(bill_total(bill))
print(bill[biggest_line_index(bill)].name)
