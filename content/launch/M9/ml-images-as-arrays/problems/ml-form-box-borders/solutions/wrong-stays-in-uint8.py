import sys
import numpy as np


def box_borders(img):
    p = np.pad(img, 1, mode="edge")
    down = p[:-2] + 2 * p[1:-1] + p[2:]
    gx = down[:, 2:] - down[:, :-2]
    side = p[:, :-2] + 2 * p[:, 1:-1] + p[:, 2:]
    gy = side[2:] - side[:-2]
    gx, gy = gx.astype(np.int64), gy.astype(np.int64)
    strength = np.sqrt(gx * gx + gy * gy)
    direction = np.degrees(np.arctan2(gy, gx)) % 360
    return strength, direction


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        at += 2
        img = np.array(data[at:at + H * W], dtype=np.int64).astype(np.uint8).reshape(H, W)
        at += H * W
        strength, direction = box_borders(img)
        for part in (strength, direction):
            for row in np.asarray(part, dtype=np.float64):
                out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
