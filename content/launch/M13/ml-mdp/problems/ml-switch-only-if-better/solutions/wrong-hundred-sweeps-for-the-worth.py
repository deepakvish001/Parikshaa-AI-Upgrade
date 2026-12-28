import sys
import numpy as np


def improve_habits(P, R, gamma, start):
    places = np.arange(len(R))
    habit = np.array(start)
    rounds = 0
    while True:
        rounds += 1
        V = np.zeros(len(R))
        for _ in range(100):
            V = R[places, habit] + gamma * (P[places, habit] @ V)
        scores = R + gamma * (P @ V)
        best = scores.max(axis=1)
        better = best - scores[places, habit] > 1e-7
        if not better.any():
            return rounds, habit, V
        lowest = np.argmax(scores >= best[:, None] - 1e-7, axis=1)
        habit = np.where(better, lowest, habit)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        P = np.array(data[at:at + S * A * S], dtype=np.float64).reshape(S, A, S) / 100
        at += S * A * S
        R = np.array(data[at:at + S * A], dtype=np.float64).reshape(S, A)
        at += S * A
        start = np.array(data[at:at + S], dtype=np.int64)
        at += S
        rounds, habit, V = improve_habits(P, R, gamma, start)
        print(int(rounds))
        print(" ".join(str(int(h)) for h in habit))
        print(" ".join("%.6f" % (v + 0.0) for v in V))


main()
