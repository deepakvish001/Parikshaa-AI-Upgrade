import sys
import numpy as np


def shared_step(A, B, W, b, pull):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return out

    out = []
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at:at + 3])
        at += 3
        A, B, W, b, pull = take(n, d), take(n, d), take(d, m), take(m), take(n)
        loss, dW, db = shared_step(A, B, W, b, pull)
        out.append("%.6f" % loss)
        for row in list(np.reshape(dW, (d, m))) + [np.reshape(db, m)]:
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
