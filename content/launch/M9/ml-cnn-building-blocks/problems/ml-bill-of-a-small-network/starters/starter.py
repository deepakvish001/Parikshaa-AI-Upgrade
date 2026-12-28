import sys
import numpy as np


def network_bill(shape, layers):
    return [0] * len(layers), [0] * len(layers)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        *shape, q = (int(v) for v in rows[at].split())
        layers = []
        for row in rows[at + 1:at + 1 + q]:
            kind, *v = row.split()
            layers.append((kind, *(int(x) for x in v)))
        at += 1 + q
        params, work = network_bill(tuple(shape), layers)
        params, work = [int(v) for v in params], [int(v) for v in work]
        for a, b in zip(params, work):
            print(a, b)
        print(sum(params), sum(work), params.index(max(params)) + 1, work.index(max(work)) + 1)


main()
