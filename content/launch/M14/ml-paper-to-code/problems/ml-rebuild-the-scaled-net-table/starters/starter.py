import sys
import numpy as np


def scaled(base, w, d, u, wrule, drule):
    c0, ch, classes, stages = base
    return [c0] + [s[3] for s in stages] + [ch], [s[4] for s in stages]


def cost(base, w, d, size, u, wrule, drule):
    return 0, 0


def rebuild_table(base, u, rows, asked):
    return 0, 0, [(0, 0) for _ in asked]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 0

    def take(count):
        nonlocal at
        at += count
        return data[at - count:at]

    for _ in range(take(1)[0]):
        n, c0, ch, classes, u = take(5)
        base = (c0, ch, classes, [tuple(take(5)) for _ in range(n)])
        rows = [tuple(take(5)) for _ in range(take(1)[0])]
        asked = [tuple(take(3)) for _ in range(take(1)[0])]
        wrule, drule, costs = rebuild_table(base, u, rows, asked)
        print(wrule, drule)
        for (w, d, size), (params, work) in zip(asked, costs):
            wide, deep = scaled(base, w, d, u, wrule, drule)
            print(*wide, *deep)
            print(params, work)


main()
