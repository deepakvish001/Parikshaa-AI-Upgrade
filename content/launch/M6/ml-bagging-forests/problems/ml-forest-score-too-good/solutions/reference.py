import sys
import numpy as np


def honest_score(draws, votes, y, classes):
    T, n = votes.shape
    seen = np.zeros((T, n), dtype=bool)
    for k in range(T):
        seen[k, draws[k]] = True
    counts = np.zeros((n, classes), dtype=np.int64)
    for c in range(classes):
        counts[:, c] = ((votes == c) & ~seen).sum(axis=0)
    used = counts.sum(axis=1) > 0
    if not used.any():
        return 0.0, 0
    answer = counts.argmax(axis=1)
    return (answer == y)[used].mean(), int(used.sum())


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        T, m, n, C = (int(v) for v in data[at:at + 4])
        at += 4
        draws = data[at:at + T * m].reshape(T, m).copy()
        at += T * m
        votes = data[at:at + T * n].reshape(T, n).copy()
        at += T * n
        y = data[at:at + n].copy()
        at += n
        score, used = honest_score(draws, votes, y, C)
        print("%.6f %d" % (score, used))


main()
