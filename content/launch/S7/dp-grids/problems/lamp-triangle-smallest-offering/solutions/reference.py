import sys


def cheapest_descent(price):
    n = len(price)
    best = price[n - 1][:]
    for i in range(n - 2, -1, -1):
        for j in range(i + 1):
            best[j] = price[i][j] + min(best[j], best[j + 1])  # viz: take
    return best[0]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    price = []
    at = 1
    for i in range(n):
        price.append([int(x) for x in data[at:at + i + 1]])
        at += i + 1
    print(cheapest_descent(price))


main()
