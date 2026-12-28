import sys
import numpy as np


def score_messages(X, y, K, alpha, Q):
    size = np.bincount(y, minlength=K).astype(float)
    have = np.zeros((K, X.shape[1]))
    for c in range(K):
        have[c] = X[y == c].sum(axis=0)
    p = (have + alpha) / (size[:, None] + 2 * alpha)
    scores = np.log(size / len(y)) + Q @ np.log(p).T
    scores = scores + (1 - Q) @ np.log(1 - p).T
    top = scores.max(axis=1, keepdims=True)
    return scores, np.argmax(scores >= top - 1e-9, axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, V, K, m = [int(x) for x in data[at:at + 4]]
        alpha = float(data[at + 4])
        at += 5
        rows = np.array(data[at:at + n * (V + 1)], dtype=np.int64).reshape(n, V + 1)
        at += n * (V + 1)
        Q = np.array(data[at:at + m * V], dtype=np.int64).reshape(m, V)
        at += m * V
        scores, picks = score_messages(rows[:, 1:], rows[:, 0], K, alpha, Q)
        for i in range(m):
            out.append("%d " % picks[i] + " ".join("%.8f" % s for s in scores[i]))
    print("\n".join(out))


main()
