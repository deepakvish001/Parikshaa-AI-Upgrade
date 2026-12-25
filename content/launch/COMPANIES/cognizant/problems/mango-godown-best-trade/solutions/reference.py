import sys


def best_profit(price, d, c):
    best = 0
    cheapest = None
    for j in range(d, len(price)):
        i = j - d
        value = price[i] - c * i
        if cheapest is None or value < cheapest:
            cheapest = value
        best = max(best, price[j] - c * j - cheapest)  # viz: sell
    return best


def main():
    data = sys.stdin.read().split()
    d, c = int(data[1]), int(data[2])
    price = [int(x) for x in data[3:]]
    print(best_profit(price, d, c))


main()
