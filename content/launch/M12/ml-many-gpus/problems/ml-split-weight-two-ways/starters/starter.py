import sys
import numpy as np


def split_block(X, W1, b1, W2, b2, cuts):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        n, d, f, o, k = (int(v) for v in data[at:at + 5])
        at += 5
        cuts = take(k).astype(np.int64)
        b1, b2 = take(f), take(o)
        X, W1, W2 = take(n, d), take(d, f), take(f, o)
        parts, Y, sent = split_block(X, W1, b1, W2, b2, cuts)
        out.append(" ".join("%.6f" % np.abs(parts[i]).max() for i in range(k)))
        out += [" ".join("%.6f" % v for v in row) for row in Y]
        out.append(str(int(sent)))
    print("\n".join(out))


main()
