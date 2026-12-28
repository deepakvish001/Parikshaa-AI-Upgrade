import sys
import numpy as np


def improve_habits(P, R, gamma, start):
    pass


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
