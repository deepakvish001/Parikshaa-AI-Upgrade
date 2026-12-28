import sys
import numpy as np


def whole_product(A, B, za, zb, bias, mult, shift, zo):
    a = A.astype(np.int64)
    b = B.astype(np.int64)
    k = A.shape[1]
    row = -zb * a.sum(axis=1)
    col = bias.astype(np.int64) - za * b.sum(axis=0) + k * za * zb
    acc = a @ b + row[:, None] + col
    scaled = (acc.astype(np.int32) * np.int32(mult)).astype(np.int64) + (1 << (shift - 1)) >> shift
    return row, col, np.clip(scaled + zo, -128, 127)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, m, za, zb, zo, mult, shift = (int(v) for v in data[at:at + 8])
        at += 8
        A = data[at:at + n * k].reshape(n, k).astype(np.int8)
        at += n * k
        B = data[at:at + k * m].reshape(k, m).astype(np.int8)
        at += k * m
        bias = data[at:at + m].astype(np.int32)
        at += m
        row, col, Q = whole_product(A, B, za, zb, bias, mult, shift, zo)
        print(*[int(v) for v in row])
        print(*[int(v) for v in col])
        Q = np.asarray(Q).astype(np.int64)
        if n * m <= 400:
            for out in Q.tolist():
                print(*out)
        else:
            print(*Q.sum(axis=1).tolist())
            print(*Q.sum(axis=0).tolist())


main()
