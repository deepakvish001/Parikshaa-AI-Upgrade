import sys


def best(orders, forced):
    low = float("-inf")
    table = [0]
    for d, p, i in orders:
        new = [low] * (len(table) + 1)
        for k, value in enumerate(table):
            if value == low:
                continue
            if i != forced:
                new[k] = max(new[k], value)
            if k + 1 <= d:
                new[k + 1] = max(new[k + 1], value + p)
        table = new
    return max(table)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    orders = sorted((data[1 + 2 * i], data[2 + 2 * i], i) for i in range(n))
    answer = []
    for i in range(n):
        without = best([o for o in orders if o[2] != i], -1)
        free = best([(o[0], 0 if o[2] == i else o[1], o[2]) for o in orders], i)
        answer.append(without - free)
    print(*answer)


main()
