import sys
import numpy as np


def sweep_topics(doc, word, topic, pinned, D, V, alpha, beta, U):
    return topic.copy(), np.full((len(alpha), V), 0.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, D, V, K, S = (int(x) for x in data[at:at + 5])
        beta = float(data[at + 5])
        at += 6
        alpha = np.array(data[at:at + K], dtype=np.float64)
        at += K
        doc, word, topic, pinned = np.array(data[at:at + 4 * n], dtype=np.int64).reshape(4, n)
        at += 4 * n
        U = np.array(data[at:at + S * n], dtype=np.float64).reshape(S, n)
        at += S * n
        z, share = sweep_topics(doc, word, topic, pinned, D, V, alpha, beta, U)
        print(*(int(k) for k in z))
        for row in share:
            print(" ".join("%.6f" % x for x in row))


main()
