import math
import sys
import numpy as np


def cut_blame(X, Y, W, U, b, v, k):
    X, Y, W, U, b, v = (a.tolist() for a in (X, Y, W, U, b, v))
    H, T = len(b), len(X[0])
    grads = {k: [[0.0] * H for _ in range(H)], T: [[0.0] * H for _ in range(H)]}
    for words, wanted in zip(X, Y):
        states = [[0.0] * H]
        for x in words:
            old = states[-1]
            states.append([math.tanh(b[j] + sum(x[d] * W[d][j] for d in range(len(x))) + sum(old[g] * U[g][j] for g in range(H))) for j in range(H)])
        for chunk, grad in grads.items():
            later = [0.0] * H
            for t in range(T - 1, -1, -1):
                if (t + 1) % chunk == 0:
                    later = [0.0] * H
                h, old = states[t + 1], states[t]
                miss = sum(p * q for p, q in zip(h, v)) - wanted[t]
                inner = [(miss * v[j] + later[j]) * (1 - h[j] ** 2) for j in range(H)]
                for g in range(H):
                    for j in range(H):
                        grad[g][j] += old[g] * inner[j]
                later = [sum(U[g][j] * inner[j] for j in range(H)) for g in range(H)]
    cut, full = grads[k], grads[T]
    size = math.sqrt(sum(p * p for row in full for p in row))
    off = math.sqrt(sum((p - q) ** 2 for r, s in zip(cut, full) for p, q in zip(r, s)))
    return cut, off / size if size > 0 else 0.0


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(*shape, kind=np.float64):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return part

    for _ in range(int(take(1)[0])):
        N, T, D, H, k = (int(v) for v in take(5))
        X = take(N, T, D)
        Y = take(N, T)
        W, U, b, v = take(D, H), take(H, H), take(H), take(H)
        cut, gap = cut_blame(X, Y, W, U, b, v, k)
        print("%.6f" % gap)
        for row in cut:
            print(" ".join("%.6f" % x for x in row))


main()
