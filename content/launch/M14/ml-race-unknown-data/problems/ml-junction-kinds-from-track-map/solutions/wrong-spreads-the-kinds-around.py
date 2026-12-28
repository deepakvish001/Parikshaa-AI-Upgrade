import sys
import numpy as np


def junction_kinds(kinds, tracks, k):
    n = len(kinds)
    A = np.zeros((n, n))
    A[tracks[:, 0], tracks[:, 1]] = 1.0
    A[tracks[:, 1], tracks[:, 0]] = 1.0
    sure = (kinds[:, None] == np.arange(k)).astype(float)
    flow = sure.copy()
    for _ in range(60):
        flow = A @ flow / np.maximum(A.sum(axis=1, keepdims=True), 1.0)
        flow[kinds >= 0] = sure[kinds >= 0]
    return flow.argmax(axis=1)
    scale = 1.0 / np.sqrt(A.sum(axis=1) + 5.0)
    values, vectors = np.linalg.eigh(A * scale[:, None] * scale[None, :])
    pick = np.argsort(-np.abs(values))[:k]
    place = vectors[:, pick] * values[pick]
    known = kinds >= 0
    group = kinds.copy()
    for turn in range(30):
        use = known if turn == 0 else np.ones(n, dtype=bool)
        mids = np.stack([place[use & (group == c)].mean(axis=0) for c in range(k)])
        group = ((place[:, None] - mids[None]) ** 2).sum(axis=2).argmin(axis=1)
        group[known] = kinds[known]
    return group


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at + 2]), int(data[at + 3])
        at += 5
        kinds = np.array(data[at:at + n], dtype=np.int64)
        m = int(data[at + n])
        at += n + 1
        tracks = np.array(data[at:at + 2 * m], dtype=np.int64).reshape(m, 2)
        at += 2 * m
        got = junction_kinds(kinds, tracks, k)
        print(" ".join(str(int(x)) for x in np.asarray(got)[kinds < 0]))


main()
