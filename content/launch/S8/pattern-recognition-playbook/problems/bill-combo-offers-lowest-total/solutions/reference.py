import sys


def lowest_bill(price, d):
    # Return the lowest total of the bill.
    n = len(price)
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        low = best[i - 1] + price[i - 1]
        if i >= 2:
            low = min(low, best[i - 2] + max(0, price[i - 2] + price[i - 1] - d))
        if i >= 3:
            three = price[i - 3:i]
            low = min(low, best[i - 3] + sum(three) - min(three))
        best[i] = low  # viz: fill
    return best[n]


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    price = [int(x) for x in data[2:]]
    print(lowest_bill(price, d))


main()
