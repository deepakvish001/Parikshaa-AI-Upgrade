import sys
import json

import numpy as np


def three_facts(a):
    return a.shape[-1] if a.ndim else 0, a.shape, a.size


def show(shape):
    if len(shape) == 1:
        return "(%d,)" % shape[0]
    return "(" + ",".join(str(int(s)) for s in shape) + ")"


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        ndim, shape, size = three_facts(np.array(json.loads(rows[1 + i])))
        print(ndim, show(shape), size)


main()
