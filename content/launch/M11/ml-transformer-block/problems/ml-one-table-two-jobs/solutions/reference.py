import sys
import numpy as np


def table_gradient(E, A, ids, target):
    n = len(ids)
    at = np.arange(n)
    h = E[ids] @ A
    s = h @ E.T
    s = s - s.max(axis=1, keepdims=True)
    p = np.exp(s)
    mass = p.sum(axis=1, keepdims=True)
    loss = (np.log(mass[:, 0]) - s[at, target]).mean()
    p = p / mass
    p[at, target] -= 1
    G = p / n
    grad = G.T @ h
    np.add.at(grad, ids, G @ E @ A.T)
    return loss, grad


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, d, n = (int(x) for x in data[at:at + 3])
        at += 3
        E = np.array(data[at:at + V * d], dtype=np.float64).reshape(V, d)
        at += V * d
        A = np.array(data[at:at + d * d], dtype=np.float64).reshape(d, d)
        at += d * d
        ids = np.array(data[at:at + n], dtype=np.int64)
        target = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        at += 2 * n
        loss, grad = table_gradient(E, A, ids, target)
        print("%.6f" % loss)
        for row in grad:
            print(" ".join("%.6f" % x for x in row))


main()
