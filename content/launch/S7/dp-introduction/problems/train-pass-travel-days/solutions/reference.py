import sys


def cheapest_passes(days, a, b, c):
    money = [0] * (len(days) + 1)
    week = month = 0
    for i, day in enumerate(days):
        while days[week] <= day - 7:
            week += 1
        while days[month] <= day - 30:
            month += 1
        money[i + 1] = min(money[i] + a, money[week] + b, money[month] + c)  # viz: day
    return money[-1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(cheapest_passes(data[4:], data[1], data[2], data[3]))


main()
