import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, price = data[0], {spot: p for spot, p in enumerate(data[1:], 1)}
    swaps = 0
    for spot in sorted(price, reverse=True):
        under = [(price[c], c) for c in (2 * spot, 2 * spot + 1) if c in price]
        if under and min(under)[0] < price[spot]:
            other = min(under)[1]
            price[spot], price[other] = price[other], price[spot]
            swaps += 1
    print(swaps)
    print(*[price[s] for s in range(1, n + 1)])


main()
