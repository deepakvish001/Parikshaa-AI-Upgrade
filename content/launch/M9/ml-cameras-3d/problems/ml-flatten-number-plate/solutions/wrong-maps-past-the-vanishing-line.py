import sys
import numpy as np


def rescaling(p):
    mean = p.mean(axis=0)
    far = np.sqrt(((p - mean) ** 2).sum(axis=1)).mean()
    s = np.sqrt(2.0) / far
    return np.array([[s, 0, -s * mean[0]], [0, s, -s * mean[1]], [0, 0, 1.0]])


def flatten_plate(photo, plate, ask):
    S, T = rescaling(photo), rescaling(plate)
    one = np.ones((len(photo), 1))
    p = np.hstack((photo, one)) @ S.T
    q = np.hstack((plate, one)) @ T.T
    zero = np.zeros_like(p)
    A = np.vstack((
        np.hstack((-p, zero, q[:, :1] * p)),
        np.hstack((zero, -p, q[:, 1:2] * p)),
    ))
    values, vectors = np.linalg.eigh(A.T @ A)
    G = vectors[:, 0].reshape(3, 3)
    H = np.linalg.inv(T) @ G @ S
    H = H / np.sqrt((H * H).sum())
    if H[2, 0] * photo[0, 0] + H[2, 1] * photo[0, 1] + H[2, 2] < 0:
        H = -H
    out = np.hstack((ask, np.ones((len(ask), 1)))) @ H.T
    ok = out[:, 2] != 0
    flat = out[:, :2] / np.where(ok, out[:, 2], 1.0)[:, None]
    flat[~ok] = 0.0
    return H, ok, flat


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        rows = data[at:at + 4 * n].reshape(n, 4)
        at += 4 * n
        ask = data[at:at + 2 * m].reshape(m, 2)
        at += 2 * m
        H, ok, flat = flatten_plate(rows[:, :2], rows[:, 2:], ask)
        for r in H.tolist():
            print("%.9f %.9f %.9f" % tuple(r))
        print("\n".join("%d %.6f %.6f" % (o, p[0], p[1]) for o, p in zip(ok.tolist(), flat.tolist())))


main()
