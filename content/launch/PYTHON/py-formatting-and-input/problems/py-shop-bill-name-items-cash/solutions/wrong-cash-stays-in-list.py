def settle(text):
    name, *words = text.split()
    cash = words[-1]
    prices = [int(w) for w in words]
    return name, len(prices), max(prices, default=0), int(cash) - sum(prices)


def main():
    for _ in range(int(input())):
        print(*settle(input()))


main()
