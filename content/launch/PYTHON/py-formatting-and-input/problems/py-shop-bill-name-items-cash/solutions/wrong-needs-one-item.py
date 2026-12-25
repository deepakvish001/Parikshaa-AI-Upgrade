def settle(text):
    name, first, *words, cash = text.split()
    words = [first] + words
    prices = [int(w) for w in words]
    return name, len(prices), max(prices, default=0), int(cash) - sum(prices)


def main():
    for _ in range(int(input())):
        print(*settle(input()))


main()
