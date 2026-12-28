import sys
import numpy as np


def place(settings):
    L = settings[:, 0]
    u, c = np.radians(settings[:, 1]), np.radians(settings[:, 2])
    return np.stack((L * np.cos(u) * np.sin(c), L * np.cos(u) * np.cos(c), L * np.sin(u)), axis=1)


def kite_moves(settings, changes):
    L = settings[:, 0]
    u, c = np.radians(settings[:, 1]), np.radians(settings[:, 2])
    su, cu, sc, cc = np.sin(u), np.cos(u), np.sin(c), np.cos(c)
    deg = np.pi / 180
    J = np.zeros((len(L), 3, 3))
    J[:, 0, 0] = cu * sc
    J[:, 0, 1] = -L * su * sc * deg
    J[:, 0, 2] = L * cu * cc * deg
    J[:, 1, 0] = cu * cc
    J[:, 1, 1] = -L * su * cc * deg
    J[:, 1, 2] = -L * cu * sc * deg
    J[:, 2, 0] = su
    J[:, 2, 1] = L * cu * deg
    move = np.einsum("nji,nj->ni", J, changes)
    gap = place(settings) + move - place(settings + changes)
    return J, move, np.sqrt((gap ** 2).sum(axis=1))


def show(row):
    return " ".join("%.6f" % (round(float(v), 6) + 0.0) for v in row)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = np.array(data[at:at + 6 * n], dtype=np.float64).reshape(n, 6)
        at += 6 * n
        J, move, miss = kite_moves(rows[:, :3].copy(), rows[:, 3:].copy())
        for i in range(n):
            print(show(J[i].ravel()))
            print(show(list(move[i]) + [miss[i]]))


main()
