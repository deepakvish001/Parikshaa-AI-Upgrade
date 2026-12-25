import sys


def least_pipe(n, x, y):
    # x and y are the tank coordinates in slope order. Return the least pipe.
    cost = [[0] * n for _ in range(n)]
    cut = [[i] * n for i in range(n)]
    for i in range(n - 2, -1, -1):
        row, row_cut, below = cost[i], cut[i], cut[i + 1]
        x_i = x[i]
        for j in range(i + 1, n):
            low = row_cut[j - 1]
            high = below[j] if below[j] < j - 1 else j - 1
            y_j = y[j]
            best, where = 1 << 60, low
            for k in range(low, high + 1):
                total = row[k] + cost[k + 1][j] + x[k + 1] - x_i + y[k] - y_j
                if total < best:
                    best, where = total, k
            row[j] = best  # viz: block
            row_cut[j] = where
    return cost[0][n - 1] + x[0] + y[n - 1]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1::2]]
    y = [int(v) for v in data[2::2]]
    print(least_pipe(n, x, y))


main()
