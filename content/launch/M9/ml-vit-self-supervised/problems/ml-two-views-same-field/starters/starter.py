import sys
import numpy as np


def pull_and_push(x, mate, T):
    # TODO: your code here
    return 0.0, np.zeros(x.shape)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, T = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        mate = np.array(data[at:at + n], dtype=np.int64)
        at += n
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        loss, grad = pull_and_push(x, mate, T)
        print("%.6f" % loss)
        for row in np.asarray(grad).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
