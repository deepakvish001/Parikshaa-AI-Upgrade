def settle(text):
    name, *words, cash = text.split()
    prices = [int(w) for w in words]
    return name, len(prices), int(max(words, default="0")), int(cash) - sum(prices)


def main():
    for _ in range(int(input())):
        print(*settle(input()))


main()
