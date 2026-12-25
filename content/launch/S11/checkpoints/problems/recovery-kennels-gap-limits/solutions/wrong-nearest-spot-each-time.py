import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    x = data[1:n + 1]
    y = x[0]
    cost = 0
    for i in range(1, n):
        lo, hi = data[n + 1 + 2 * (i - 1)], data[n + 2 + 2 * (i - 1)]
        y = min(max(x[i], y + lo), y + hi)
        cost += abs(y - x[i])
    print(cost)


main()
