import sys
import numpy as np


def summary(Q, K, V):
    state = np.zeros((len(Q), V.shape[1] + 2))
    if len(K) == 0:
        state[:, 0] = -np.inf
        return state
    score = Q @ K.T
    state[:, 0] = score.max(axis=1)
    score -= state[:, :1]
    np.exp(score, out=score)
    state[:, 1] = score.sum(axis=1)
    state[:, 2:] = score @ V
    return state


def merge(a, b):
    top = np.maximum(a[:, 0], b[:, 0])
    base = np.where(np.isfinite(top), top, 0.0)
    shrink_a = np.exp(a[:, 0] - base)[:, None]
    shrink_b = np.exp(b[:, 0] - base)[:, None]
    out = np.empty_like(a)
    out[:, 1:] = shrink_a * a[:, 1:] / np.maximum(a[:, 1:2], 1) + shrink_b * b[:, 1:] / np.maximum(b[:, 1:2], 1)
    out[:, 0] = top
    return out


def finish(state):
    out = state[:, 1:].copy()
    out[:, 0] = state[:, 0] + np.log(state[:, 1])
    out[:, 1:] /= state[:, 1:2]
    return out


def main():
    read = sys.stdin.readline

    def table(rows, cols):
        lines = [read().split() for _ in range(rows)]
        return np.array(lines, dtype=np.float64).reshape(rows, cols)

    def checked(state):
        if np.shape(state) != (m, e + 2):
            print("a state must have the shape (m, e + 2)")
            sys.exit()
        return state

    for _ in range(int(read())):
        m, d, e, p = (int(x) for x in read().split())
        Q = table(m, d)
        pile = []
        for i in range(p):
            c, joins = (int(x) for x in read().split())
            chunk = table(c, d + e)
            pile.append(checked(summary(Q, chunk[:, :d], chunk[:, d:])))
            if i == p - 1:
                joins = len(pile) - 1
            for _ in range(joins):
                b = pile.pop()
                a = pile.pop()
                pile.append(checked(merge(a, b)))
        out = finish(pile[0])
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out))


main()
