import sys
import numpy as np


def calm_gradient(X, Ws, bs, y, limit):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return part

    for _ in range(int(data[0])):
        n, layers, limit = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        size = [int(v) for v in data[at:at + layers + 1]]
        at += layers + 1
        X = take(n, size[0])
        Ws, bs = [], []
        for l in range(layers):
            Ws.append(take(size[l], size[l + 1]))
            bs.append(take(size[l + 1]))
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        norms, dWs, dbs = calm_gradient(X, Ws, bs, y, limit)
        if np.shape(norms) != (n,) or [np.shape(g) for g in dWs] != [W.shape for W in Ws] or [np.shape(g) for g in dbs] != [b.shape for b in bs]:
            print("wrong shape")
            continue
        rows = [norms]
        for dW, db in zip(dWs, dbs):
            rows += [*dW, db]
        for row in rows:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
