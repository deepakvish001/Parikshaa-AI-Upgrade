import sys
import numpy as np


def paint_pixels(lens, R, centre, pixels, near, far, slabs, balls, background):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, slabs, b = int(data[at]), int(data[at + 1]), int(data[at + 2])
        near, far = float(data[at + 3]), float(data[at + 4])
        lens = data[at + 5:at + 9]
        R = data[at + 9:at + 18].reshape(3, 3)
        centre = data[at + 18:at + 21]
        background = data[at + 21:at + 24]
        at += 24
        balls = data[at:at + 8 * b].reshape(b, 8)
        at += 8 * b
        pixels = data[at:at + 2 * n].reshape(n, 2)
        at += 2 * n
        paint, solid, depth = paint_pixels(lens, R, centre, pixels, near, far, slabs, balls, background)
        print("\n".join("%.6f %.6f %.6f %.6f %.6f" % (*c, s, z) for c, s, z in zip(paint.tolist(), solid.tolist(), depth.tolist())))


main()
