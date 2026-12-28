import sys
import numpy as np


def fall_back_table(C, u, d):
    p = u / u.sum()
    T = C.sum(axis=1)
    unseen = C == 0
    room = unseen @ p
    pot = d * (~unseen).sum(axis=1) / np.maximum(T, 1)
    gives = (T > 0) & (room > 0)
    alpha = np.where(gives, pot / np.where(room > 0, room, 1.0), 0.0)
    alpha[T == 0] = 1.0
    cut = np.where(gives, d, 0.0)
    seen_part = (C - cut[:, None]) / np.maximum(T, 1)[:, None]
    even = alpha * room / np.maximum(unseen.sum(axis=1), 1)
    return np.where(unseen, even[:, None], seen_part), alpha


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, V, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        d = float(data[at + 3])
        at += 4
        u = np.array(data[at:at + V], dtype=np.int64)
        at += V
        C = np.array(data[at:at + H * V], dtype=np.int64).reshape(H, V)
        at += H * V
        cells = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        Q, alpha = fall_back_table(C, u, d)
        for a, b in cells:
            print("%.8f %.8f" % (Q[a, b], alpha[a]))


main()
