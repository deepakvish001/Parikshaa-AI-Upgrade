import sys
import numpy as np


def lens_at(x, y, lens):
    k1, k2, p1, p2, k3 = lens
    s = x * x + y * y
    g = 1 + s * (k1 + s * (k2 + s * k3))
    dx = 2 * p1 * x * y + p2 * (s + 2 * x * x)
    dy = p1 * (s + 2 * y * y) + 2 * p2 * x * y
    return g, dx, dy


def straighten_kerb(seen, camera, lens, tol, most):
    scale, shift = camera[:2], camera[2:]
    bx, by = ((seen - shift) / scale).T
    x, y = bx.copy(), by.copy()
    steps = np.zeros(len(seen), dtype=np.int64)
    moving = np.arange(len(seen))
    for _ in range(most):
        g, dx, dy = lens_at(x[moving], y[moving], lens)
        nx = (bx[moving] - dx) / g
        g, dx, dy = lens_at(nx, y[moving], lens)
        ny = (by[moving] - dy) / g
        far = (np.abs(nx - x[moving]) >= tol) | (np.abs(ny - y[moving]) >= tol)
        x[moving], y[moving] = nx, ny
        steps[moving] += 1
        moving = moving[far]
        if len(moving) == 0:
            break
    g, dx, dy = lens_at(x, y, lens)
    again = np.stack((g * x + dx, g * y + dy), axis=1) * scale + shift
    gap = np.sqrt(((again - seen) ** 2).sum(axis=1))
    return np.stack((x, y), axis=1) * scale + shift, steps, gap


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, most, tol = int(data[at]), int(data[at + 1]), float(data[at + 2])
        camera = np.array(data[at + 3:at + 7], dtype=np.float64)
        lens = np.array(data[at + 7:at + 12], dtype=np.float64)
        at += 12
        seen = np.array(data[at:at + 2 * n], dtype=np.float64).reshape(n, 2)
        at += 2 * n
        straight, steps, gap = straighten_kerb(seen, camera, lens, tol, most)
        print("\n".join("%.6f %.6f %d %.6f" % (p[0], p[1], s, d) for p, s, d in zip(straight.tolist(), steps.tolist(), gap.tolist())))


main()
