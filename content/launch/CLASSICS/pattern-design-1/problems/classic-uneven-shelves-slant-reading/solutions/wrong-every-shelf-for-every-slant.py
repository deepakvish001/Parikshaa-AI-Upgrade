import sys


def main():
    data = sys.stdin.read().split()
    n, p = int(data[0]), 1
    rows = []
    for _ in range(n):
        k = int(data[p])
        rows.append(data[p + 1:p + 1 + k])
        p += 1 + k
    last = max(i + len(row) for i, row in enumerate(rows))
    order = []
    for d in range(last):
        for i in range(n - 1, -1, -1):
            j = d - i
            if 0 <= j < len(rows[i]):
                order.append(rows[i][j])
    print(*order)


main()
