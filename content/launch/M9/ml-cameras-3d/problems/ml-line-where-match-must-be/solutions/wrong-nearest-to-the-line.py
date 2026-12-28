import sys
import numpy as np


def match_cars(first, second, clicks, cars, limit):
    K1, R1, t1 = first
    K2, R2, t2 = second
    R = R2 @ R1.T
    x, y, z = t2 - R @ t1
    cross = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]])
    F = np.linalg.inv(K2).T @ cross @ R @ np.linalg.inv(K1)
    p = np.column_stack((clicks, np.ones(len(clicks))))
    q = np.column_stack((cars, np.ones(len(cars))))
    ahead = p @ F.T
    back = q @ F
    size2 = (ahead[:, :2] ** 2).sum(axis=1)
    size1 = (back[:, :2] ** 2).sum(axis=1)
    error = np.abs(ahead @ q.T)
    s = error / np.sqrt(size2[:, None] + size1[None, :])
    best = (error / np.sqrt(size2)[:, None]).argmin(axis=1)
    at = np.arange(len(p))
    away = error[at, best] / np.sqrt(size2)
    least = s[at, best]
    ok = least <= limit
    lines = ahead / (np.sqrt(size2) * np.sign(ahead[:, 2]))[:, None]
    return lines, np.where(ok, best, -1), np.where(ok, away, 0.0), np.where(ok, least, 0.0)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, m, limit = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        cams = []
        for _ in range(2):
            fx, fy, cx, cy = data[at:at + 4]
            K = np.array([[fx, 0, cx], [0, fy, cy], [0, 0, 1]])
            cams.append((K, data[at + 4:at + 13].reshape(3, 3), data[at + 13:at + 16].copy()))
            at += 16
        clicks = data[at:at + 2 * n].reshape(n, 2)
        at += 2 * n
        cars = data[at:at + 2 * m].reshape(m, 2)
        at += 2 * m
        lines, best, away, least = match_cars(cams[0], cams[1], clicks, cars, limit)
        print("\n".join("%.6f %.6f %.6f %d %.6f %.6f" % (*l, b, d, s) for l, b, d, s in zip((np.round(lines, 9) + 0.0).tolist(), best.tolist(), away.tolist(), least.tolist())))


main()
