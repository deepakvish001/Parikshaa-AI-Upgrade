import sys
import numpy as np

np.broadcast_shapes = None
np.broadcast = None


def result_shape(a, b):
    # TODO: return the result shape as a tuple, or None
    return ()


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
