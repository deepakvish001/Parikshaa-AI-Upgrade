import sys
import numpy as np


def match_cars(first, second, clicks, cars, limit):
    pass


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
