import sys
import numpy as np


def locate_poles(cams, marks, shown):
    size = np.sqrt((cams[:, 2, :3] ** 2).sum(axis=1))
    size = size * np.sign(np.linalg.det(cams[:, :, :3] / size[:, None, None]))
    P = cams / size[:, None, None]
    # rows has the shape (poles, photos, 2, 4)
    rows = marks[:, :, :, None] * P[None, :, 2:3, :] - P[None, :, :2, :]
    rows = np.where(shown[:, :, None, None], rows, 0.0)
    A, b = rows[..., :3], -rows[..., 3]
    square = np.einsum("nmki,nmkj->nij", A, A)
    right = np.einsum("nmki,nmk->ni", A, b)
    views = shown.sum(axis=1)
    ok = views >= 2
    square[~ok] = np.eye(3)
    right[~ok] = 0.0
    four = np.linalg.svd(np.concatenate((rows.reshape(len(rows), -1, 4), np.zeros((len(rows), 2, 4))), axis=1))[2][:, -1]
    places = np.where(ok[:, None], four[:, :3] / np.where(np.abs(four[:, 3:]) < 1e-12, 1.0, four[:, 3:]), 0.0)
    abc = np.einsum("mij,nj->nmi", P[:, :, :3], places) + P[None, :, :, 3]
    use = shown & ok[:, None]
    depth = np.where(use, abc[:, :, 2], 1.0)
    miss = ((abc[:, :, :2] / depth[:, :, None] - marks) ** 2).sum(axis=2)
    error = np.sqrt(np.where(use, miss, 0.0).sum(axis=1) / np.maximum(views, 1))
    status = np.where(ok, np.where((depth > 0).all(axis=1), 1, 2), 0)
    return status, places, error


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        cams = data[at:at + 12 * m].reshape(m, 3, 4)
        at += 12 * m
        table = data[at:at + 3 * n * m].reshape(n, m, 3)
        at += 3 * n * m
        status, places, error = locate_poles(cams, table[:, :, 1:].copy(), table[:, :, 0] == 1)
        print("\n".join("%d %.6f %.6f %.6f %.6f" % (s, p[0], p[1], p[2], e) for s, p, e in zip(status.tolist(), places.tolist(), error.tolist())))


main()
