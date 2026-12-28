import sys
import numpy as np


def full_return(X, W1, b1, W2, b2, y):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, h, k = (int(v) for v in data[at:at + 4])
        at += 4
        parts = []
        for shape in ((n, d), (d, h), (h,), (h, k), (k,)):
            size = int(np.prod(shape))
            parts.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        X, W1, b1, W2, b2 = parts
        loss, *grads = full_return(X, W1, b1, W2, b2, y)
        grads = [np.asarray(g) for g in grads]
        if [g.shape for g in grads] != [(d, h), (h,), (h, k), (k,)]:
            print("wrong shape")
            continue
        dW1, db1, dW2, db2 = grads
        for row in [[loss], *dW1, db1, *dW2, db2]:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
