import sys


def bill_for(u):
    # Return the bill for u units: 50 fixed, units 1-100 at 3, 101-300 at 5, the rest at 8.
    # TODO: your code here
    return 0


def all_bills(units):
    # Return a list with the bill of every meter, in the same order.
    n = len(units)
    bills = [0] * n
    # TODO: your code here
    return bills


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    units = [int(x) for x in data[1:1 + n]]
    bills = all_bills(units)
    sys.stdout.write(" ".join(map(str, bills)) + "\n")


main()
