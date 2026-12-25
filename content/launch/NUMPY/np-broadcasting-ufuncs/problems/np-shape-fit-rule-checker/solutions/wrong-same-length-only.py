import sys
import numpy as np

np.broadcast_shapes = None
np.broadcast = None


def result_shape(a, b):
    k = max(len(a), len(b))
    if len(a) != len(b):
        return None
    x = np.array((1,) * (k - len(a)) + a, dtype=np.int64)
    y = np.array((1,) * (k - len(b)) + b, dtype=np.int64)
    if not np.all((x == y) | (x == 1) | (y == 1)):
        return None
    return tuple(np.where(x == 1, y, x).tolist())


def main():
    lines = sys.stdin.read().split("\n")
    for case in range(int(lines[0])):
        a = tuple(map(int, lines[1 + 2 * case].split()))[1:]
        b = tuple(map(int, lines[2 + 2 * case].split()))[1:]
        shape = result_shape(a, b)
        if shape is None:
            print("NO")
        else:
            print(len(shape), *shape)


main()
