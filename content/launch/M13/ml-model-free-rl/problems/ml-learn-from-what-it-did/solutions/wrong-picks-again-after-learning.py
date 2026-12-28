import sys
import numpy as np


def best_move(row):
    return int(np.argmax(row >= row.max() - 1e-9))


def learn_by_playing(goes, points, start, draws, alpha, gamma, eps):
    S, A = goes.shape
    Q = np.zeros((S, A))
    n = len(draws) - 1

    def choose(s, k):
        u, v = draws[k]
        return int(v * A) if u < eps else best_move(Q[s])

    games = 0
    s, a = start, choose(start, 0)
    for k in range(n):
        z, r = goes[s, a], points[s, a]
        if z == -1:
            Q[s, a] += alpha * (r - Q[s, a])
            games += 1
            s, a = start, choose(start, k + 1)
        else:
            b = choose(z, k + 1)
            Q[s, a] += alpha * (r + gamma * Q[z, b] - Q[s, a])
            s, a = z, choose(z, k + 1)
    return Q, games


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, start, n = (int(x) for x in data[at:at + 4])
        alpha, gamma, eps = (float(x) for x in data[at + 4:at + 7])
        at += 7
        goes = np.array(data[at:at + S * A], dtype=np.int64).reshape(S, A)
        at += S * A
        points = np.array(data[at:at + S * A], dtype=np.int64).reshape(S, A)
        at += S * A
        draws = np.array(data[at:at + 2 * (n + 1)], dtype=np.float64).reshape(n + 1, 2)
        at += 2 * (n + 1)
        Q, games = learn_by_playing(goes, points, start, draws, alpha, gamma, eps)
        for row in Q:
            print(" ".join("%.6f" % x for x in row))
        print(games)


main()
