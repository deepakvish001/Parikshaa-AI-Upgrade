import sys
import numpy as np


def slips(typed, vocab):
    # ready for you: slips between every typed name and every village
    lx = np.array([len(x) for x in typed])
    ly = np.array([len(y) for y in vocab])
    X = np.zeros((len(typed), lx.max()), dtype=np.int8)
    Y = np.ones((len(vocab), ly.max()), dtype=np.int8)
    for i, x in enumerate(typed):
        X[i, :len(x)] = [ord(c) for c in x]
    for i, y in enumerate(vocab):
        Y[i, :len(y)] = [ord(c) for c in y]
    D = np.zeros((lx.max() + 1, ly.max() + 1, len(typed), len(vocab)), dtype=np.int8)
    same = [[X[:, i, None] == Y[None, :, j] for j in range(ly.max())] for i in range(lx.max())]
    for i in range(lx.max() + 1):
        for j in range(ly.max() + 1):
            if i == 0 or j == 0:
                D[i, j] = i + j
                continue
            best = np.minimum(D[i - 1, j], D[i, j - 1]) + 1
            best = np.minimum(best, D[i - 1, j - 1] + ~same[i - 1][j - 1])
            if i > 1 and j > 1:
                swap = same[i - 1][j - 2] & same[i - 2][j - 1]
                best = np.where(swap, np.minimum(best, D[i - 2, j - 2] + 1), best)
            D[i, j] = best
    return D[lx[:, None], ly[None, :], np.arange(len(typed))[:, None], np.arange(len(vocab))[None, :]].astype(np.int64)


def fix_route(vocab, step, typed, slip, far):
    V, n = len(vocab), len(typed)
    d = slips(typed, vocab)
    limit = np.maximum(d.min(axis=1, keepdims=True), far)
    own = np.where(d <= limit, slip * d, 10 ** 12)
    move = step[:V, :V]
    rest = np.zeros((n, V), dtype=np.int64)
    rest[-1] = own[-1] + step[:V, V]
    for i in range(n - 2, -1, -1):
        rest[i] = own[i] + (move + rest[i + 1]).min(axis=1)
    here = step[V, :V] + rest[0]
    come = np.zeros((n, V), dtype=np.int64)
    come[0] = step[V, :V] + own[0]
    for i in range(1, n):
        come[i] = own[i] + (come[i - 1][:, None] + move).min(axis=0)
    end = come[-1] + step[:V, V]
    ids = [int(end.argmin())]
    for i in range(n - 2, -1, -1):
        ids.append(int((come[i] + move[:, ids[-1]]).argmin()))
    return ids[::-1], int(end.min())


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n, slip, far = [int(x) for x in data[at:at + 4]]
        at += 4
        vocab = data[at:at + V]
        at += V
        step = np.array(data[at:at + (V + 1) ** 2], dtype=np.int64).reshape(V + 1, V + 1)
        at += (V + 1) ** 2
        typed = data[at:at + n]
        at += n
        ids, cost = fix_route(vocab, step, typed, slip, far)
        print(cost)
        print(" ".join(vocab[b] for b in ids))


main()
