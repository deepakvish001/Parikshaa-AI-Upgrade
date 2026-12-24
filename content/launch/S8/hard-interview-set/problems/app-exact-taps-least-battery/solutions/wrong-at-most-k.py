import sys
from operator import add


def join_tables(rows, table):
    cols = list(zip(*table))
    return [[min(map(add, row, col)) for col in cols] for row in rows]


def cheapest_taps(v, buttons, k):
    inf = float("inf")
    step = [[inf] * v for _ in range(v)]
    for i in range(v):
        step[i][i] = 0
    for a, b, c in buttons:
        step[a - 1][b - 1] = min(step[a - 1][b - 1], c)
    reach = [[0] + [inf] * (v - 1)]
    while k:
        if k & 1:
            reach = join_tables(reach, step)  # viz: use
        step = join_tables(step, step)  # viz: double
        k >>= 1
    return -1 if reach[0][v - 1] == inf else reach[0][v - 1]


def main():
    d = list(map(int, sys.stdin.read().split()))
    v, e, k = d[:3]
    buttons = [d[3 + 3 * i: 6 + 3 * i] for i in range(e)]
    print(cheapest_taps(v, buttons, k))


main()
