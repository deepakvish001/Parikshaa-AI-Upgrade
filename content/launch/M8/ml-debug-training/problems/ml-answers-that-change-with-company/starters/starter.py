import sys
import numpy as np

EPS = 0.00001


def learn(net, X):
    H = X @ net["A"]
    mean, var = H.mean(axis=0), H.var(axis=0)
    r = net["rate"]
    net["mean"] = (1 - r) * net["mean"] + r * mean
    net["var"] = (1 - r) * net["var"] + r * var


def score(net, X):
    H = X @ net["A"]
    mean, var = H.mean(axis=0), H.var(axis=0)
    r = net["rate"]
    net["mean"] = (1 - r) * net["mean"] + r * mean
    net["var"] = (1 - r) * net["var"] + r * var
    U = (H - mean) / np.sqrt(var + EPS)
    return np.maximum(U, 0) @ net["v"] + net["c"]


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        d, h, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        net = {"rate": take(1)[0], "A": take(d, h), "v": take(h), "c": take(1)[0]}
        net["mean"], net["var"] = np.zeros(h), np.ones(h)
        for _ in range(k):
            event, n = data[at], int(data[at + 1])
            at += 2
            X = take(n, d)
            if event == "L":
                learn(net, X)
            else:
                print(" ".join("%.6f" % s for s in score(net, X)))
        print(" ".join("%.6f" % z for z in net["mean"]))
        print(" ".join("%.6f" % z for z in net["var"]))


main()
