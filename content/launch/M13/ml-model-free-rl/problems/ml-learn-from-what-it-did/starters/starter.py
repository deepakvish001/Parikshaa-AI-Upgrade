import sys
import numpy as np


def best_move(row):
    return int(np.argmax(row >= row.max() - 1e-9))


def learn_by_playing(goes, points, start, draws, alpha, gamma, eps):
    pass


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
