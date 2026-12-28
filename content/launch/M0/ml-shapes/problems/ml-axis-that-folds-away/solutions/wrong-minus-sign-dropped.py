import sys
import numpy as np


def shape_after_sum(shape, axis, keep):
    axis = abs(axis) % len(shape)
    middle = (1,) if keep else ()
    return shape[:axis] + middle + shape[axis + 1:]


def show(shape):
    if len(shape) == 1:
        return "(%d,)" % shape[0]
    return "(" + ",".join(str(int(s)) for s in shape) + ")"


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        d, axis, keep = data[at:at + 3]
        at += 3
        print(show(shape_after_sum(tuple(data[at:at + d]), axis, keep == 1)))
        at += d


main()
