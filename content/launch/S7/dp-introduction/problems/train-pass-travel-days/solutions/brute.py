import sys


def walk(days, price, i):
    if i == len(days):
        return 0
    best = 10 ** 18
    for length, cost in price:
        j = i
        while j < len(days) and days[j] < days[i] + length:
            j += 1
        best = min(best, cost + walk(days, price, j))
    return best


data = [int(x) for x in sys.stdin.read().split()]
print(walk(data[4:], [(1, data[1]), (7, data[2]), (30, data[3])], 0))
