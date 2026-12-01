import sys


class Item:
    def __init__(self, name, price, qty):
        self.name = name
        self.price = price
        self.qty = qty


def bill_total(bill):
    # Return the sum of price * qty over every line of the bill.
    # TODO: your code here
    return 0


def biggest_line_index(bill):
    # Return the index of the line with the biggest price * qty.
    # On a tie, return the index of the first such line.
    # TODO: your code here
    return 0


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
