import sys


def find(rows, name):
    for item, qty in rows:
        if item == name:
            return qty
    return 0


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        sizes = [int(data[pos]), int(data[pos + 1]), int(data[pos + 2])]
        pos += 3
        tables = []
        for size in sizes:
            tables.append([(data[pos + 2 * i], int(data[pos + 2 * i + 1])) for i in range(size)])
            pos += 2 * size
        order = []
        for item, _q in tables[0] + tables[1]:
            if item not in order:
                order.append(item)
        print(len(order))
        for item in order:
            b, i, s = (find(table, item) for table in tables)
            print(item, b, i, s, b + i - s)


main()
