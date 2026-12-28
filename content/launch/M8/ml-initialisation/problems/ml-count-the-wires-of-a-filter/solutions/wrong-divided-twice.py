import sys
import numpy as np


def count_wires(shape, kind, groups, rule):
    places = int(np.prod(shape[2:], dtype=np.int64))
    first = shape[0] // groups * places
    second = max(1, shape[1] // groups) * places
    fan_in, fan_out = (second, first) if kind == "conv" else (first, second)
    wires = {"xavier": fan_in + fan_out, "he-in": fan_in, "he-out": fan_out}[rule]
    return fan_in, fan_out, np.sqrt(2.0 / wires)


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        w = row.split()
        shape = tuple(int(x) for x in w[3:])
        print("%d %d %.6f" % count_wires(shape, w[0], int(w[2]), w[1]))


main()
