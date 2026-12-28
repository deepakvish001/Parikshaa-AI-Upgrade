import sys
import numpy as np


def score_messages(X, y, K, alpha, Q):
    return np.zeros((len(Q), K)), np.zeros(len(Q), dtype=int)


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
