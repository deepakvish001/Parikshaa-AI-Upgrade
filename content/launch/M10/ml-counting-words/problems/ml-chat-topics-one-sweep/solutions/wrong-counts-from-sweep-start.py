import sys
import numpy as np


def sweep_topics(doc, word, topic, pinned, D, V, alpha, beta, U):
    K = len(alpha)
    z = topic.copy()
    chat = np.zeros((D, K))
    used = np.zeros((V, K))
    total = np.zeros(K)
    np.add.at(chat, (doc, z), 1)
    np.add.at(used, (word, z), 1)
    np.add.at(total, z, 1)
    free = np.flatnonzero(pinned == 0).tolist()
    for u in U:
        old = (chat.copy(), used.copy(), total.copy(), z.copy())
        for i in free:
            c, m, k = chat[doc[i]], used[word[i]], z[i]
            c[k] -= 1
            m[k] -= 1
            total[k] -= 1
            own = np.zeros(K)
            own[old[3][i]] = 1
            weights = (old[0][doc[i]] - own + alpha) * (old[1][word[i]] - own + beta) / (old[2] - own + V * beta)
            run = np.cumsum(weights)
            k = min(int(np.searchsorted(run, u[i] * run[-1], side="right")), K - 1)
            z[i] = k
            c[k] += 1
            m[k] += 1
            total[k] += 1
    return z, ((used + beta) / (total + V * beta)).T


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
