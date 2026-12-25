import sys
from math import comb
from operator import add


def shared_exactly(n, m, k, phones):
    # phones[i] is the app set of phone i as a bit mask. Return one count for each phone.
    size = 1 << m
    table = [0] * size
    for x in phones:
        table[x] += 1
    bits = [0] * size
    for s in range(1, size):
        bits[s] = bits[s >> 1] + (s & 1)
    for j in range(m):
        h = 1 << j
        for i in range(0, size, 2 * h):
            table[i:i + h] = map(add, table[i:i + h], table[i + h:i + 2 * h])  # viz: up
    weight = [(-1) ** (s - k) * comb(s, k) if s >= k else 0 for s in range(m + 1)]
    table = [table[s] * weight[bits[s]] for s in range(size)]
    for j in range(m):
        h = 1 << j
        for i in range(0, size, 2 * h):
            table[i + h:i + 2 * h] = map(add, table[i + h:i + 2 * h], table[i:i + h])  # viz: down
    return [table[x] - (1 if bits[x] == k else 0) for x in phones]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    print(*shared_exactly(n, m, k, data[3:]))


main()
