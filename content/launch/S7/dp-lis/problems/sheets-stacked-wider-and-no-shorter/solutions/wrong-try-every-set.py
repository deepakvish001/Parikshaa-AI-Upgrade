import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    boards = sorted(zip(data[1::2], data[2::2]))
    top = 0
    for mask in range(1, 1 << n):
        row = [boards[i] for i in range(n) if mask >> i & 1]
        if all(a[0] < b[0] and a[1] <= b[1] for a, b in zip(row, row[1:])):
            top = max(top, len(row))
    print(top)


main()
