import sys
import numpy as np


def keep_moves(W, moves):
    return W, 0


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, a, b, g = (int(v) for v in data[at:at + 4])
        at += 4
        moves = data[at:at + g * n].reshape(g, n)
        at += g * n
        size = n * n * a * b
        W = data[at:at + size].reshape(n, a, n, b).transpose(0, 2, 1, 3).astype(np.float64)
        at += size
        x = data[at:at + n * b].reshape(n, b).astype(np.float64)
        at += n * b
        A, free = keep_moves(W.copy(), moves)
        A = np.asarray(A, dtype=np.float64)
        out.append("%d %.8f" % (free, ((A - W) ** 2).sum()))
        for row in np.einsum("ijrc,jc->ir", A, x):
            out.append(" ".join("%.8f" % v for v in row))
    print("\n".join(out))


main()
