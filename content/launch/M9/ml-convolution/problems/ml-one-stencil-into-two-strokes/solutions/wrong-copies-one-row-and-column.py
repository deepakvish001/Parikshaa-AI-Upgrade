import sys
import numpy as np


def two_strokes(kernel, image):
    u, s, vt = np.linalg.svd(kernel.astype(np.float64), full_matrices=False)
    error = float(np.sqrt(np.sum(s[1:] ** 2)))
    i, j = np.unravel_index(np.argmax(np.abs(kernel)), kernel.shape)
    column = kernel[:, j].astype(np.float64)
    row = kernel[i] / (kernel[i, j] if kernel[i, j] else 1)
    view = np.lib.stride_tricks.sliding_window_view
    tall = view(image.astype(np.float64), len(column), axis=0) @ column
    out = view(tall, len(row), axis=1) @ row
    return error < 1e-6, error, out


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    lines = []
    for _ in range(int(data[0])):
        kh, kw, H, W = (int(v) for v in data[at:at + 4])
        at += 4
        kernel = data[at:at + kh * kw].reshape(kh, kw)
        at += kh * kw
        image = data[at:at + H * W].reshape(H, W)
        at += H * W
        pure, error, out = two_strokes(kernel, image)
        lines.append("%s %.6f" % ("yes" if pure else "no", error))
        for row in out.tolist():
            lines.append(" ".join("%.6f" % v for v in row))
    print("\n".join(lines))


main()
