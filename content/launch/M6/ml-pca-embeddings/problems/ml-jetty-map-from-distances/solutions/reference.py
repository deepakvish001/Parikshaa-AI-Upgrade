import sys
import numpy as np


def draw_map(D):
    n = D.shape[0]
    A = D ** 2
    row = A.mean(axis=1, keepdims=True)
    B = -0.5 * (A - row - row.T + A.mean())
    values, vectors = np.linalg.eigh(B)
    values, vectors = values[::-1][:2], vectors[:, ::-1][:, :2]
    points = np.zeros((n, 2))
    for a in range(len(values)):
        if values[a] <= 1e-6:
            continue
        v = vectors[:, a]
        size = np.abs(v)
        lead = v[np.argmax(size > size.max() - 1e-9)]
        points[:, a] = np.sqrt(values[a]) * (v if lead > 0 else -v)
    gap = points[:, None, :] - points[None, :, :]
    worst = np.abs(D - np.sqrt((gap ** 2).sum(axis=2))).max()
    return points, worst


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        D = data[at:at + n * n].reshape(n, n)
        at += n * n
        points, worst = draw_map(D)
        for x, y in points:
            print("%.6f %.6f" % (x, y))
        print("%.6f" % worst)


main()
