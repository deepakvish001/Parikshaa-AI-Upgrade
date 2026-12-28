import sys
import numpy as np


def layer_sheet(c_in, c_out, size, kernel, stride, pad, dilation, groups, bias):
    if c_in % groups or c_out % groups:
        return None
    sides = []
    for n, k, s, p, d in zip(size, kernel, stride, pad, dilation):
        room = n + 2 * p - d * (k - 1) - 1
        side = int(room / s) + 1
        if side < 1:
            return None
        sides.append(side)
    params = c_out * (c_in // groups) * kernel[0] * kernel[1]
    params += c_out * bias
    return sides[0], sides[1], params


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    for row in data[1:].reshape(int(data[0]), 14).tolist():
        pairs = [tuple(row[i:i + 2]) for i in range(2, 12, 2)]
        sheet = layer_sheet(row[0], row[1], *pairs, row[12], row[13])
        print("impossible" if sheet is None else "%d %d %d" % tuple(sheet))


main()
