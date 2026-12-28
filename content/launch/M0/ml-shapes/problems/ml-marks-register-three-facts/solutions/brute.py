import sys
import json


def how_many(x):
    if not isinstance(x, list):
        return 1
    return sum(how_many(y) for y in x)


def three_facts(a):
    shape = []
    inside = a
    while isinstance(inside, list):
        shape.append(len(inside))
        if not inside:
            break
        inside = inside[0]
    return len(shape), shape, how_many(a)


def show(shape):
    if len(shape) == 1:
        return "(%d,)" % shape[0]
    return "(" + ",".join(str(s) for s in shape) + ")"


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        ndim, shape, size = three_facts(json.loads(rows[1 + i]))
        print(ndim, show(shape), size)


main()
