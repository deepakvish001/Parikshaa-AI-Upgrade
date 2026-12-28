import sys
import numpy as np


def shared_step(A, B, W, b, pull):
    n = len(A)
    U = np.tanh(A @ W + b)
    V = np.tanh(B @ W + b)
    gap = U - V
    loss = float(pull @ (gap ** 2).sum(axis=1)) / n
    dU = 2 * gap * pull[:, None] / n
    back_a = dU * (1 - U ** 2)
    back_b = -dU * (1 - V ** 2)
    dW = (A.T @ back_a + B.T @ back_b) / 2
    db = (back_a.sum(axis=0) + back_b.sum(axis=0)) / 2
    return loss, dW, db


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
