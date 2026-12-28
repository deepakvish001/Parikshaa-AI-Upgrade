import sys
import numpy as np


def axis_parts(old, new):
    q = np.clip((np.arange(new) + 0.5) * old / new - 0.5, 0, old - 1)
    a = np.floor(q).astype(np.int64)
    return a, np.minimum(a + 1, old - 1), q - a


def new_size(img, H2, W2, way):
    H, W, _ = img.shape
    if way == "near":
        rows = np.minimum(np.round((np.arange(H2) + 0.5) * H / H2), H - 1).astype(np.int64)
        cols = np.minimum(np.round((np.arange(W2) + 0.5) * W / W2), W - 1).astype(np.int64)
        return img[rows][:, cols]
    r0, r1, fr = axis_parts(H, H2)
    c0, c1, fc = axis_parts(W, W2)
    fr = fr[:, None, None]
    fc = fc[None, :, None]
    top = img[r0][:, c0] * (1 - fc) + img[r0][:, c1] * fc
    low = img[r1][:, c0] * (1 - fc) + img[r1][:, c1] * fc
    return top * (1 - fr) + low * fr


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        H, W, C, H2, W2 = [int(x) for x in data[at:at + 5]]
        way = data[at + 5]
        at += 6
        img = np.array(data[at:at + H * W * C], dtype=np.float64).reshape(H, W, C)
        at += H * W * C
        res = np.asarray(new_size(img, H2, W2, way), dtype=np.float64)
        for row in res:
            out.append(" ".join("%.6f" % v for v in row.ravel()))
    print("\n".join(out))


main()
