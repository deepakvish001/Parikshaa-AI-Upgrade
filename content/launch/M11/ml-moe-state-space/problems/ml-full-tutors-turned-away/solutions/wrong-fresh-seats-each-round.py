import sys
import numpy as np


def seat_questions(X, S, A, H, k, percent):
    n, E = S.shape
    seats = (percent * n * k + 100 * E - 1) // (100 * E)
    wishes = np.argsort(-S, axis=1, kind="stable")[:, :k]
    top = np.take_along_axis(S, wishes, axis=1)
    w = np.exp(top - top[:, :1])
    w /= w.sum(axis=1, keepdims=True)
    queue = wishes.T.ravel()
    by_tutor = np.argsort(queue, kind="stable")
    grouped = queue[by_tutor]
    start = np.searchsorted(grouped, np.arange(E))
    place = np.empty(n * k, dtype=np.int64)
    for r in range(k):
        part = wishes[:, r]
        order = np.argsort(part, kind="stable")
        first = np.searchsorted(part[order], np.arange(E))
        place[r * n + order] = np.arange(n) - first[part[order]]
    seated = (place < seats).reshape(k, n).T
    dropped = np.bincount(queue, weights=place >= seats, minlength=E).astype(np.int64)
    alone = np.flatnonzero(~seated.any(axis=1))
    w = w * seated
    Y = X * (w[:, :, None] * A[wishes]).sum(axis=1) + (w[:, :, None] * H[wishes]).sum(axis=1)
    return seats, dropped, alone, Y


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        block = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        n, d, E, k, percent = (int(v) for v in data[at:at + 5])
        at += 5
        X, S, A, H = take(n, d), take(n, E), take(E, d), take(E, d)
        seats, dropped, alone, Y = seat_questions(X, S, A, H, k, percent)
        print(int(seats), *[int(v) for v in dropped])
        print(len(alone), *[int(v) for v in alone])
        for row in np.asarray(Y).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
