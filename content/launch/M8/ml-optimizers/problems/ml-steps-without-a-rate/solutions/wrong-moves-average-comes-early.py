import sys
import numpy as np


def train(w, grads, rho, a, b):
    w = w.copy()
    E = np.zeros_like(w)
    D = np.zeros_like(w)
    far = np.zeros_like(w)
    last = np.zeros_like(w)
    move = np.zeros_like(w)
    for g in grads:
        E = rho * E + (1 - rho) * g * g
        last, move = move, -np.sqrt((D + a) / (E + b)) * g
        D = rho * D + (1 - rho) * last * last
        w += move
        far += np.abs(move)
    return w, far


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, R, rep = (int(x) for x in data[at:at + 3])
        rho, a, b = (float(x) for x in data[at + 3:at + 6])
        at += 6
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        rows = np.array(data[at:at + R * d], dtype=np.float64).reshape(R, d)
        at += R * d
        for part in train(w, np.tile(rows, (rep, 1)), rho, a, b):
            print(" ".join("%.7f" % x for x in part))


main()
