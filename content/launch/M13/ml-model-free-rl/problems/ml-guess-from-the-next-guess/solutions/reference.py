import sys
import numpy as np


def learn_minutes(start, moves, alpha, gamma):
    V = start.astype(np.float64)
    total = 0.0
    for s, r, z in moves.tolist():
        later = 0.0 if z == -1 else V[z]
        d = r + gamma * later - V[s]
        V[s] += alpha * d
        total += abs(d)
    return V, total / len(moves)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, n = int(data[at]), int(data[at + 1])
        alpha, gamma = float(data[at + 2]), float(data[at + 3])
        at += 4
        start = np.array(data[at:at + S], dtype=np.int64)
        at += S
        moves = np.array(data[at:at + 3 * n], dtype=np.int64).reshape(n, 3)
        at += 3 * n
        V, size = learn_minutes(start, moves, alpha, gamma)
        print(" ".join("%.6f" % x for x in V))
        print("%.6f" % size)


main()
