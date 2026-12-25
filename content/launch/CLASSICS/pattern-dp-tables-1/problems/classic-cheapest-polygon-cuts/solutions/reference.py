import sys


def smallest_bill(w):
    n = len(w)
    table = [[0] * n for _ in range(n)]
    for gap in range(2, n):
        for i in range(n - gap):
            j = i + gap
            row, side = table[i], w[i] * w[j]
            best = min(row[k] + table[k][j] + side * w[k] for k in range(i + 1, j))
            row[j] = best  # viz: run
    return table[0][n - 1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(smallest_bill(data[1:]))


main()
