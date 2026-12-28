import sys
import numpy as np


def cut_tiles(photo, ph, pw):
    H, W, C = photo.shape
    five = photo.reshape(H // ph, ph, W // pw, pw, C)
    return five.transpose(0, 2, 1, 3, 4).reshape(-1, ph * pw * C)


def join_tiles(tokens, H, W, ph, pw):
    C = tokens.shape[1] // (ph * pw)
    five = tokens.reshape(W // pw, H // ph, ph, pw, C).transpose(1, 0, 2, 3, 4)
    return five.transpose(0, 2, 1, 3, 4).reshape(H, W, C)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        op = data[at]
        H, W, C, ph, pw = [int(x) for x in data[at + 1:at + 6]]
        at += 6
        values = np.array(data[at:at + H * W * C], dtype=np.int64)
        at += H * W * C
        if op == "cut":
            rows = np.asarray(cut_tiles(values.reshape(H, W, C), ph, pw))
        else:
            photo = np.asarray(join_tiles(values.reshape(-1, ph * pw * C), H, W, ph, pw))
            rows = photo.reshape(photo.shape[0], -1) if photo.ndim == 3 else photo
        for row in np.atleast_2d(rows).tolist():
            out.append(" ".join(map(str, row if isinstance(row, list) else [row])))
    print("\n".join(out))


main()
