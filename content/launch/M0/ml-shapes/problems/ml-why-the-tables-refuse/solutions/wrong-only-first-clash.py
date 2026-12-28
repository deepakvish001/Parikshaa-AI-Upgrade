import sys
import numpy as np


def check_shapes(op, a, b, axis):
    if op == "matmul":
        if a[1] != b[0]:
            return "clash", [(1, 0)]
        return "fits", (a[0], b[1])
    if len(a) != len(b):
        return "clash", []
    axis = axis % len(a)
    clash = [(i, i) for i in range(len(a)) if i != axis and a[i] != b[i]]
    if clash:
        return "clash", clash[:1]
    shape = list(a)
    shape[axis] += b[axis]
    return "fits", tuple(shape)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        op, axis = data[at], None
        at += 1
        if op == "concatenate":
            axis = int(data[at])
            at += 1
        shapes = []
        for _ in range(2):
            k = int(data[at])
            shapes.append(tuple(int(x) for x in data[at + 1:at + 1 + k]))
            at += 1 + k
        word, answer = check_shapes(op, shapes[0], shapes[1], axis)
        print(word, *np.array(answer, dtype=np.int64).ravel().tolist())


main()
