import sys


def cheapest_passes(days, lengths, prices):
    money = [0] * (len(days) + 1)
    first = [0] * len(lengths)
    for i, day in enumerate(days):
        best = 10 ** 18
        for j, length in enumerate(lengths):
            while days[first[j]] <= day - length:
                first[j] += 1
            best = min(best, money[first[j]] + prices[j])
        money[i + 1] = best  # viz: day
    return money[-1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    k = data[1]
    lengths = data[2:2 + 2 * k:2]
    prices = data[3:2 + 2 * k:2]
    print(cheapest_passes(data[2 + 2 * k:], lengths, prices))


main()
