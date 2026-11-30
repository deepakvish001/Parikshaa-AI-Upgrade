import sys


def bill_for(u):
    # The fixed 50, then each slab charges only the units that fall inside it.
    bill = 50
    bill += 3 * min(u, 100)
    if u > 100:
        bill += 5 * (min(u, 300) - 100)
    if u > 300:
        bill += 8 * (u - 300)
    return bill


def all_bills(units):
    n = len(units)
    bills = [0] * n
    for i in range(n):
        bills[i] = bill_for(units[i])  # viz: bill
    return bills


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    units = [int(x) for x in data[1:1 + n]]
    bills = all_bills(units)
    sys.stdout.write(" ".join(map(str, bills)) + "\n")


main()
