def main():
    data = iter(map(int, open(0).read().split()))
    for _ in range(next(data)):
        days, rate, k = next(data), next(data), next(data)
        leave = [next(data) for _ in range(k)]
        card = [rate for _ in range(days)]
        for day in leave:
            card[day - 1] = 0
        print(*card)
        print(sum(card))


main()
