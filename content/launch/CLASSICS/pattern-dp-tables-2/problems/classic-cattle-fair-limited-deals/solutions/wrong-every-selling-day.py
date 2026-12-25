import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    price = [int(x) for x in data[2:]]
    k = min(k, n // 2)
    best = [[0] * (n + 2) for _ in range(k + 1)]
    for deals in range(1, k + 1):
        for day in range(n - 1, -1, -1):
            value = best[deals][day + 1]
            for sell in range(day + 1, n):
                got = price[sell] - price[day] + best[deals - 1][sell + 1]
                if got > value:
                    value = got
            best[deals][day] = value
    print(best[k][0])


main()
