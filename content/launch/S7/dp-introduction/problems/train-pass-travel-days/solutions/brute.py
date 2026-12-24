import sys


def walk(days, kinds, i):
    if i == len(days):
        return 0
    best = 10 ** 18
    for length, cost in kinds:
        j = i
        while j < len(days) and days[j] < days[i] + length:
            j += 1
        best = min(best, cost + walk(days, kinds, j))
    return best


data = [int(x) for x in sys.stdin.read().split()]
k = data[1]
kinds = [(data[2 + 2 * j], data[3 + 2 * j]) for j in range(k)]
print(walk(data[2 + 2 * k:], kinds, 0))
