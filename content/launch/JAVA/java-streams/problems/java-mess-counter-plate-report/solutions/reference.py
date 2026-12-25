import sys


def main():
    lines = sys.stdin.read().split("\n")
    book = {}
    for row in lines[1:int(lines[0]) + 1]:
        part = row.split()
        entry = book.setdefault(part[0], [0, 0, set()])
        entry[0] += 1
        entry[1] += len(part) - 2
        entry[2].update(part[2:])
    for counter in sorted(book):
        orders, plates, menu = book[counter]
        print(counter, orders, plates, ",".join(sorted(menu)) or "-")


main()
