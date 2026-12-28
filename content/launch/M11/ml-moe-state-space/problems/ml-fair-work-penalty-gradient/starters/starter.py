import sys
import numpy as np


def fair_work(S, real, weight):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, E, weight = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        real = np.array(data[at:at + n], dtype=np.int64)
        at += n
        S = np.array(data[at:at + n * E], dtype=np.float64).reshape(n, E)
        at += n * E
        loss, G = fair_work(S, real, weight)
        print("%.9f" % loss)
        for row in np.asarray(G).tolist():
            print(" ".join("%.9f" % v for v in row))


main()
