import sys


def one_round(price):
    # price[0] is spot 1. Change the list and return the number of swaps.
    n = len(price)
    swaps = 0
    for i in range(n // 2 - 1, -1, -1):
        c = 2 * i + 1  # viz: look
        if c + 1 < n and price[c + 1] < price[c]:
            c += 1
        if price[c] <= price[i]:
            price[i], price[c] = price[c], price[i]  # viz: swap
            swaps += 1
    return swaps


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    price = data[1:]
    print(one_round(price))
    print(*price)


main()
