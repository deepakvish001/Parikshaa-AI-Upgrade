import sys
import numpy as np


def read_run(W, G):
    moves = W[1:] - W[:-1]
    now = moves.ravel()
    before = np.vstack([np.zeros_like(moves[:1]), moves[:-1]]).ravel()
    pull = -G.ravel()
    table = np.stack([pull, before], axis=1)
    lr, mu = np.linalg.lstsq(table, now, rcond=None)[0]
    lr = -(moves[0] @ G[0]) / (G[0] @ G[0])
    return lr, before @ (now - lr * pull) / (before @ before)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        T, m = int(data[at]), int(data[at + 1])
        at += 2
        W = data[at:at + (T + 1) * m].reshape(T + 1, m)
        at += (T + 1) * m
        G = data[at:at + T * m].reshape(T, m)
        at += T * m
        lr, mu = read_run(W, G)
        print("%.8f %.8f" % (lr, mu))


main()
