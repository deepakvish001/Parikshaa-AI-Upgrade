import sys
import numpy as np


def mirror(places, n):
    if n == 1:
        return np.zeros_like(places)
    k = places % (2 * (n - 1))
    return np.where(k < n, k, 2 * (n - 1) - k)


def blur_rows(x, g, r):
    places = np.arange(len(x))
    out = np.zeros_like(x)
    for k in range(-r, r + 1):
        out += g[k + r] * x[mirror(places + k, len(x))]
    return out


def soft_focus(img, sigma, s):
    r = int(np.ceil(3 * sigma))
    k = np.arange(-r, r + 1)
    g = np.exp(-k * k / (2 * sigma * sigma))
    g = g / (sigma * np.sqrt(2 * np.pi))
    down = blur_rows(img, g, r)
    both = blur_rows(down.T, g, r).T
    return (1 - s) * img + s * both


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        sigma, s = float(data[at + 2]), float(data[at + 3])
        at += 4
        img = np.array(data[at:at + H * W], dtype=np.float64).reshape(H, W)
        at += H * W
        for row in np.asarray(soft_focus(img, sigma, s), dtype=np.float64):
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
