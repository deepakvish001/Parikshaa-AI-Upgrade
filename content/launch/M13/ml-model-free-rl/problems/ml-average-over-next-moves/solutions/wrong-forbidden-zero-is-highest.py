import sys
import numpy as np


def learn_cards(allowed, log, alpha, gamma, eps):
    ok = allowed == 1
    every = ok / ok.sum(axis=1, keepdims=True)
    Q = np.zeros(allowed.shape)

    def habit(s):
        top = Q[s].max()
        best = ok[s] & (Q[s] >= top - 1e-9)
        return eps * every[s] + (1 - eps) * best / max(best.sum(), 1)

    for s, c, r, z in log.tolist():
        target = r
        if z != -1:
            target = r + gamma * (habit(z) @ Q[z])
        Q[s, c] += alpha * (target - Q[s, c])
    return Q, np.array([habit(s) for s in range(len(Q))])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        R, C, n = (int(x) for x in data[at:at + 3])
        alpha, gamma, eps = (float(x) for x in data[at + 3:at + 6])
        at += 6
        allowed = np.array(data[at:at + R * C], dtype=np.int64).reshape(R, C)
        at += R * C
        log = np.array(data[at:at + 4 * n], dtype=np.int64).reshape(n, 4)
        at += 4 * n
        Q, chances = learn_cards(allowed, log, alpha, gamma, eps)
        for row in np.concatenate((Q, chances)):
            print(" ".join("%.6f" % x for x in row))


main()
