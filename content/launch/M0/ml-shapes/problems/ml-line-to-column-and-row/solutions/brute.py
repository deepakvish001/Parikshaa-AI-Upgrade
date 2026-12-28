import sys


def column_and_row(marks):
    column = []
    for m in marks:
        column.append([m])
    row = [[m for m in marks]]
    return column, row


def show(table):
    flat = [str(m) for line in table for m in line]
    print("(%d,%d) %s" % (len(table), len(table[0]), " ".join(flat)))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        column, row = column_and_row(data[at + 1:at + 1 + n])
        at += 1 + n
        show(column)
        show(row)


main()
