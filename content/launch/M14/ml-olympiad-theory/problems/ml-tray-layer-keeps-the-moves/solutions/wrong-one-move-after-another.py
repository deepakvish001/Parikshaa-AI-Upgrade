import sys
import numpy as np


def keep_moves(W, moves):
    n, _, a, b = W.shape
    here = np.arange(n * n)
    label = here.copy()
    steps = [(m[:, None] * n + m[None, :]).ravel() for m in moves]
    while True:
        before = label
        for p in steps:
            while True:
                lower = np.minimum(label, label[p])
                if np.array_equal(lower, label):
                    break
                label, p = lower, p[p]
        label = label[label]
        if np.array_equal(label, before):
            break
    _, family, size = np.unique(label, return_inverse=True, return_counts=True)
    family = family.reshape(-1)
    order = np.argsort(family, kind="stable")
    starts = np.concatenate(([0], np.cumsum(size)[:-1]))
    total = np.add.reduceat(W.reshape(n * n, a * b)[order], starts, axis=0)
    A = W.reshape(n * n, a * b).copy()
    for m in moves:
        p = (m[:, None] * n + m[None, :]).ravel()
        mean, far, turns = A.copy(), p.copy(), 1
        while not np.array_equal(far, here):
            mean += A[far]
            far = p[far]
            turns += 1
        A = mean / turns
    A = A.reshape(W.shape)
    return A, len(size) * a * b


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
