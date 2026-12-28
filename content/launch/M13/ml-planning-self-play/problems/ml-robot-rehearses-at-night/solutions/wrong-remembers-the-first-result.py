import sys
import numpy as np


def rehearse(S, A, steps, picks, alpha, gamma, kappa):
    Q = np.zeros((S, A))
    pairs, memory = [], {}

    def learn(s, a, r, z):
        target = r
        if z >= 0:
            target = r + gamma * Q[z].max()
        Q[s, a] += alpha * (target - Q[s, a])

    for t, (s, a, r, z) in enumerate(steps.tolist(), 1):
        learn(s, a, r, z)
        if (s, a) not in memory:
            pairs.append((s, a))
            memory[(s, a)] = (r, z, t)
        memory[(s, a)] = memory[(s, a)][:2] + (t,)
        for u in picks[t - 1].tolist():
            pair = pairs[int(u * len(pairs))]
            r0, z0, last = memory[pair]
            learn(pair[0], pair[1], r0 + kappa * (t - last) ** 0.5, z0)
    return Q


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, n, K = [int(x) for x in data[at:at + 4]]
        alpha, gamma, kappa = [float(x) for x in data[at + 4:at + 7]]
        at += 7
        steps = np.array(data[at:at + 4 * n], dtype=np.int64).reshape(n, 4)
        at += 4 * n
        picks = np.array(data[at:at + n * K], dtype=np.float64).reshape(n, K)
        at += n * K
        Q = rehearse(S, A, steps, picks, alpha, gamma, kappa)
        for row in Q:
            print(" ".join("%.6f" % x for x in row))


main()
