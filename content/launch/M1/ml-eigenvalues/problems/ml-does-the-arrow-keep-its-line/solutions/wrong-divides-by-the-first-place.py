import sys
import numpy as np


def keeps_line(A, v):
    p = int(np.argmax(np.abs(v)))
    if v[p] == 0:
        return False, 0
    new = A @ v
    if v[0] == 0:
        return False, 0
    number = new[0] / v[0]
    if np.abs(new - number * v).max() > 0.0001:
        return False, 0
    return True, number


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = data[at:at + n * n].reshape(n, n)
        at += n * n
        v = data[at:at + n]
        at += n
        ok, number = keeps_line(A, v)
        print("yes %.6f" % number if ok else "no")


main()
