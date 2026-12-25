import sys
from operator import add, sub


def more_hires(m, stock, groups, asks):
    # stock[j] costumes of kind j; groups[i] = (count, mask). Return one answer per ask.
    size = 1 << m
    have = [0] * size
    for j in range(m):
        h = 1 << j
        have[h:2 * h] = [v + stock[j] for v in have[:h]]
    need = [0] * size
    for count, mask in groups:
        need[mask] += count
    for j in range(m):
        h = 1 << j
        for start in range(0, size, 2 * h):
            need[start + h:start + 2 * h] = map(add, need[start + h:start + 2 * h], need[start:start + h])
    spare = list(map(sub, have, need))  # viz: spare
    if min(spare) < 0:
        return [-1] * len(asks)
    for j in range(m):
        h = 1 << j
        for start in range(0, size, 2 * h):
            spare[start:start + h] = [x if x < y else y for x, y in zip(spare[start:start + h], spare[start + h:start + 2 * h])]  # viz: low
    return [spare[ask] for ask in asks]  # viz: out


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    m, n, q = data[:3]
    stock = data[3:3 + m]
    groups = [(data[3 + m + 2 * i], data[4 + m + 2 * i]) for i in range(n)]
    print(*more_hires(m, stock, groups, data[3 + m + 2 * n:]))


main()
