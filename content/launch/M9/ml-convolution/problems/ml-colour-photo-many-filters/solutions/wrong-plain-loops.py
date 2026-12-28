import sys
import numpy as np


def filter_photos(photos, kernels, bias, stride, pad):
    N, C, H, W = photos.shape
    O, _, kh, kw = kernels.shape
    P = np.pad(photos, ((0, 0), (0, 0), (pad, pad), (pad, pad))).tolist()
    K = kernels.tolist()
    out = []
    for photo in P:
        tables = []
        for o in range(O):
            table = []
            for top in range(0, H + 2 * pad - kh + 1, stride):
                line = []
                for left in range(0, W + 2 * pad - kw + 1, stride):
                    total = bias[o]
                    for m in range(C):
                        for i in range(kh):
                            row, own = photo[m][top + i], K[o][m][i]
                            for j in range(kw):
                                total += own[j] * row[left + j]
                    line.append(total)
                table.append(line)
            tables.append(table)
        out.append(tables)
    return np.array(out)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        N, C, H, W, O, kh, kw, stride, pad = (int(v) for v in take(9))
        photos, kernels, bias = take(N, C, H, W), take(O, C, kh, kw), take(O)
        out = filter_photos(photos, kernels, bias, stride, pad)
        print(*out.shape)
        for row in out.reshape(-1, out.shape[-1]).tolist():
            print(" ".join("%.4f" % v for v in row))


main()
