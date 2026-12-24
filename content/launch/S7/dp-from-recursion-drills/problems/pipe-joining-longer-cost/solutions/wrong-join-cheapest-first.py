import sys


def least_labour(n, lengths):
    row = list(lengths)
    spent = 0
    while len(row) > 1:
        at = min(range(len(row) - 1), key=lambda i: (max(row[i], row[i + 1]), i))
        spent += max(row[at], row[at + 1])
        row[at : at + 2] = [row[at] + row[at + 1]]
    return spent
    total = [0] * (n + 1)
    for i, x in enumerate(lengths):
        total[i + 1] = total[i] + x
    cost = [[0] * n for _ in range(n)]
    for size in range(2, n + 1):
        for i in range(n - size + 1):
            j = i + size - 1
            best = 10**18
            for k in range(i, j):
                left = total[k + 1] - total[i]
                right = total[j + 1] - total[k + 1]
                value = cost[i][k] + cost[k + 1][j] + max(left, right)
                if value < best:
                    best = value
            cost[i][j] = best  # viz: block
    return cost[0][n - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_labour(data[0], data[1:]))


main()
