import sys
import numpy as np


def fair_work(S, real, weight):
    n, E = S.shape
    N = int(real.sum())
    if N == 0:
        return 0.0, np.zeros((n, E))
    p = np.exp(S - S.max(axis=1, keepdims=True))
    p /= p.sum(axis=1, keepdims=True)
    p *= real[:, None]
    votes = np.bincount(np.argmax(S, axis=1), weights=real, minlength=E)
    f = p.sum(axis=0) / N
    mean = p.sum(axis=0) / N
    loss = weight * E * float(f @ mean)
    expected = p @ f
    G = weight * E / N * p * (f - expected[:, None])
    return loss, G


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, E, weight = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        real = np.array(data[at:at + n], dtype=np.int64)
        at += n
        S = np.array(data[at:at + n * E], dtype=np.float64).reshape(n, E)
        at += n * E
        loss, G = fair_work(S, real, weight)
        print("%.9f" % loss)
        for row in np.asarray(G).tolist():
            print(" ".join("%.9f" % v for v in row))


main()
