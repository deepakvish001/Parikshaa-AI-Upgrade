import sys
import numpy as np


def trace_shapes(shape, layers):
    return [], 0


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
        shapes, bad = trace_shapes(tuple(shape), layers)
        for s in shapes:
            print(*s)
        print("layer %d cannot work" % bad if bad else "all layers work")


main()
