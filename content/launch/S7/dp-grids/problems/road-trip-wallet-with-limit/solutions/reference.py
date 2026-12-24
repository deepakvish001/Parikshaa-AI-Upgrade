import sys


def start_money(change, cap):
    # change[i][j] is the change of money in town (i, j). Return the smallest start, or -1.
    m = len(change[0])
    closed = cap + 1
    need = [closed] * m
    for i in range(len(change) - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            if i == len(change) - 1 and j == m - 1:
                after = 0
            else:
                after = min(need[j], need[j + 1] if j + 1 < m else closed)
            before = max(0, after - change[i][j])
            need[j] = before if after <= cap and before <= cap else closed  # viz: town
    return need[0] if need[0] <= cap else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, cap = data[0], data[1], data[2]
    change = [data[3 + i * m: 3 + (i + 1) * m] for i in range(n)]
    print(start_money(change, cap))


main()
