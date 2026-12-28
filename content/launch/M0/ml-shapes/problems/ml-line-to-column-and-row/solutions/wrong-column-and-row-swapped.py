import sys
import numpy as np


def column_and_row(marks):
    return marks[np.newaxis, :], marks[:, np.newaxis]


def show(a):
    a = np.asarray(a)
    if a.ndim == 1:
        shape = "(%d,)" % a.shape[0]
    else:
        shape = "(" + ",".join(str(s) for s in a.shape) + ")"
    print(shape, " ".join(str(int(m)) for m in a.ravel()))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        marks = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        at += 1 + n
        column, row = column_and_row(marks)
        show(column)
        show(row)


main()
