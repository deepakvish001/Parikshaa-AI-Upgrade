import sys
import numpy as np


def friends_table(earlier, later, H, V, d, e):
    C = np.bincount(earlier * V + later, minlength=H * V).reshape(H, V)
    T = C.sum(axis=1)
    f = ((C > 0) / np.maximum((C > 0).sum(axis=1), 1)[:, None]).sum(axis=0)
    F = f.sum()
    if F > 0:
        g = np.maximum(f - e, 0.0) / F + e * (f > 0).sum() / F / V
    else:
        g = np.full(V, 1.0 / V)
    pay = np.array([0.0, d[0], d[1], d[2]])[np.minimum(C, 3)]
    below = np.maximum(T, 1)
    lam = np.where(T > 0, pay.sum(axis=1) / below, 1.0)
    P = (C - pay) / below[:, None] + lam[:, None] * g
    return P, lam


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, V, M, q = [int(x) for x in data[at:at + 4]]
        d = np.array(data[at + 4:at + 7], dtype=np.float64)
        e = float(data[at + 7])
        at += 8
        earlier = np.array(data[at:at + M], dtype=np.int64)
        at += M
        later = np.array(data[at:at + M], dtype=np.int64)
        at += M
        cells = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        P, lam = friends_table(earlier, later, H, V, d, e)
        for a, b in cells:
            print("%.8f %.8f" % (P[a, b], lam[a]))


main()
