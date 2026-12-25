import sys


def best_profit(price, d, c):
    best = 0
    cheapest = None
    for j in range(d, len(price)):
        i = j - d
        if cheapest is None or price[i] < cheapest:
            cheapest, bought = price[i], i
        best = max(best, price[j] - cheapest - c * (j - bought))  # viz: sell
    return best


def main():
    data = sys.stdin.read().split()
    d, c = int(data[1]), int(data[2])
    price = [int(x) for x in data[3:]]
    print(best_profit(price, d, c))


main()
