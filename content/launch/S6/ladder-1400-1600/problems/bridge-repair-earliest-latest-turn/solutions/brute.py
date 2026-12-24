import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n, m, x = int(data[0]), int(data[1]), int(data[2])
    rules = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    days = []
    for order in permutations(range(1, n + 1)):
        day = {b: i + 1 for i, b in enumerate(order)}
        if all(day[u] < day[v] for u, v in rules):
            days.append(day[x])
    if days:
        print(min(days), max(days))
    else:
        print(-1, -1)


main()
