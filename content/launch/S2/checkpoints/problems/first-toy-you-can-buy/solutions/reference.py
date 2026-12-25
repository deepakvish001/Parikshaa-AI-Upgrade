import sys


def first_toy(n, money, price):
    for i in range(n):
        if price[i] <= money:  # viz: look
            return i + 1, money - price[i]
    return -1, money


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, money = data[0], data[1]
    print(*first_toy(n, money, data[2:2 + n]))


main()
