import sys


def best_trip(budget, towns):
    money, total = budget, 0
    for town in towns:
        fits = [(town[2 * k + 1], town[2 * k]) for k in range(3) if town[2 * k] <= money]
        if not fits:
            return -1
        comfort, cost = max(fits)
        money -= cost
        total += comfort
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    towns = [data[2 + 6 * i:8 + 6 * i] for i in range(data[0])]
    print(best_trip(data[1], towns))


main()
