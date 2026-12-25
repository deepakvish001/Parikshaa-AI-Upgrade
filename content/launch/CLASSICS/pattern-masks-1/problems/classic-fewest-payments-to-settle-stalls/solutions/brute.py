import sys
from itertools import combinations


def groups(values):
    if not values:
        return 0
    first, rest = values[0], values[1:]
    best = -100
    for size in range(1, len(rest) + 1):
        for picked in combinations(range(len(rest)), size):
            if first + sum(rest[i] for i in picked) == 0:
                others = [v for i, v in enumerate(rest) if i not in picked]
                best = max(best, 1 + groups(others))
    return best


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    balance = [0] * (data[0] + 1)
    for j in range(data[1]):
        a, b, x = data[2 + 3 * j : 5 + 3 * j]
        balance[a] += x
        balance[b] -= x
    values = [v for v in balance if v != 0]
    print(len(values) - groups(values))


main()
