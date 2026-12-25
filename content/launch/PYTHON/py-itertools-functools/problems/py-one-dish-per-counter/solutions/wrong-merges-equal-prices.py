import sys


from itertools import product


def best_plate(counters, money):
    count, best, plate = 0, -1, ()
    counters = [list(dict.fromkeys(prices)) for prices in counters]
    numbers = [range(1, len(prices) + 1) for prices in counters]
    for choice in product(*numbers):
        total = sum(prices[i - 1] for prices, i in zip(counters, choice))
        if total <= money:
            count += 1
            if total > best:
                best, plate = total, choice
    return (count, best, plate)


def main():
    k, money = map(int, sys.stdin.readline().split())
    counters = []
    for _ in range(k):
        counters.append(list(map(int, sys.stdin.readline().split()))[1:])
    count, total, plate = best_plate(counters, money)
    print(count)
    if count:
        print(total)
        print(*plate)


main()
