import sys


class Item:
    def __init__(self, name, price, qty):
        self.name = name
        self.price = price
        self.qty = qty


def bill_total(bill):
    # Add price * qty of every line. Python ints never overflow; C++ and Java need 64-bit here.
    total = 0
    for i in range(len(bill)):
        line = bill[i].price * bill[i].qty
        total += line  # viz: add
    return total


def biggest_line_index(bill):
    # Keep the index of the line with the biggest price * qty. Strict > keeps the first one on a tie.
    best = 0
    for i in range(1, len(bill)):
        cost = bill[i].price * bill[i].qty
        best_cost = bill[best].price * bill[best].qty
        if cost > best_cost:  # viz: check
            best = i  # viz: move
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    bill = []
    for k in range(n):
        bill.append(Item(data[1 + 3 * k], int(data[2 + 3 * k]), int(data[3 + 3 * k])))
    total = bill_total(bill)
    b = biggest_line_index(bill)
    sys.stdout.write(str(total) + "\n" + bill[b].name + "\n")


main()
