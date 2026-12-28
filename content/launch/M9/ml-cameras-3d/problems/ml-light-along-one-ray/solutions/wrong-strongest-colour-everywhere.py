import sys
import numpy as np


def paint_pixels(lens, R, centre, pixels, near, far, slabs, balls, background):
    fx, fy, cx, cy = lens
    seen = np.column_stack(((pixels[:, 0] - cx) / fx, (pixels[:, 1] - cy) / fy, np.ones(len(pixels))))
    d = seen @ R
    thick = (far - near) / slabs
    z = near + (np.arange(slabs) + 0.5) * thick
    places = centre + z[None, :, None] * d[:, None, :]
    density = np.zeros((len(pixels), slabs))
    mixed = np.zeros((len(pixels), slabs, 3))
    for ball in balls:
        gap = places - ball[:3]
        s = ball[4] * np.exp(-np.einsum("nsk,nsk->ns", gap, gap) / (2 * ball[3] ** 2))
        density += s
        mixed += s[:, :, None] * ball[5:]
    length = thick * np.sqrt((d ** 2).sum(axis=1))
    block = density * length[:, None]
    passed = np.cumsum(block, axis=1)
    light = np.exp(-(passed - block))
    w = light * -np.expm1(-block)
    colour = np.broadcast_to((balls[:, 4:5] * balls[:, 5:]).sum(axis=0) / max(balls[:, 4].sum(), 1e-300), mixed.shape)
    left = np.exp(-passed[:, -1])
    paint = np.einsum("ns,nsk->nk", w, colour) + left[:, None] * background
    solid = w.sum(axis=1)
    ok = solid >= 0.001
    depth = np.where(ok, w @ z / np.where(ok, solid, 1.0), far)
    return paint, solid, depth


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
