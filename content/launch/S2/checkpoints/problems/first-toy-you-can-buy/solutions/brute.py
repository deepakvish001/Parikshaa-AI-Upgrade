import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, money = data[0], data[1]
    price = data[2:2 + n]
    fit = [i for i in range(n) if price[i] <= money]
    if fit:
        print(fit[0] + 1, money - price[fit[0]])
    else:
        print(-1, money)


main()
