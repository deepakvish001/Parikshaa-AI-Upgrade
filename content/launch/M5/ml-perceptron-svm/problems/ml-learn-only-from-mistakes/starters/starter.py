import sys
import numpy as np


def learn_from_mistakes(X, y, passes):
    # TODO: return w, b and the list of mistakes in each pass
    return np.zeros(X.shape[1], dtype=np.int64), 0, [0]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, passes = (int(v) for v in data[at:at + 3])
        at += 3
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        w, b, log = learn_from_mistakes(table[:, :d].copy(), table[:, d].copy(), passes)
        print(" ".join(str(int(v)) for v in log))
        print(" ".join(str(int(v)) for v in [b, *w]))


main()
