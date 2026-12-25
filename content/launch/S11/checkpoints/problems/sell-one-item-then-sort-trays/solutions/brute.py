import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    price = [int(x) for x in data[1:1 + n]]
    best, where = 0, 0
    for sold in range(n):
        row = price[:sold] + price[sold + 1:]
        right = row[:]
        for i in range(len(row) - 2, -1, -1):
            right[i] = min(right[i], right[i + 1])
        trays, top = 1, 0
        for i in range(len(row) - 1):
            top = max(top, row[i])
            if top <= right[i + 1]:
                trays += 1
        if trays > best:
            best, where = trays, sold + 1
    print(best, where)


main()
