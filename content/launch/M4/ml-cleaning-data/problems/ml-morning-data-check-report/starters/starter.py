import sys
import numpy as np


def check_report(table, low, high, most):
    # TODO: your code here
    return np.zeros((table.shape[1], 4), dtype=np.int64), 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c, copies, most = (int(x) for x in data[at:at + 4])
        at += 4
        values = np.array(data[at:at + (n + 2) * c], dtype=np.float64).reshape(n + 2, c)
        at += (n + 2) * c
        report, repeated = check_report(np.tile(values[2:], (copies, 1)), values[0], values[1], most)
        for row in np.asarray(report).tolist():
            print(" ".join(str(int(x)) for x in row))
        print(int(repeated))


main()
