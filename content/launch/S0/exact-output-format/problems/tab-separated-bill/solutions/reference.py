import sys


def main():
    data = sys.stdin.read().split()
    item, qty, price = data[0], int(data[1]), int(data[2])     # viz: read
    header = "Item\tQty\tPrice"                                 # viz: header
    row = item + "\t" + str(qty) + "\t" + str(price)            # viz: row
    print(header)
    print(row)                                                  # viz: print


main()
