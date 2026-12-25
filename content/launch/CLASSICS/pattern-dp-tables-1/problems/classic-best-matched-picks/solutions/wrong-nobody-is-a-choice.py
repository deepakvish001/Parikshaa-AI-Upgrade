import sys


def best_total(a, b):
    n, m = len(a), len(b)
    table = [[0] * m for _ in range(n)]
    for i in range(n):
        x, row, above = a[i], table[i], table[i - 1]
        for j in range(m):
            value = x * b[j]
            if i and j and above[j - 1] > 0:
                value += above[j - 1]
            if i and above[j] > value:
                value = above[j]
            if j and row[j - 1] > value:
                value = row[j - 1]
            row[j] = value  # viz: cell
    return max(0, table[n - 1][m - 1])


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    print(best_total(data[2:2 + n], data[2 + n:2 + n + m]))


main()
