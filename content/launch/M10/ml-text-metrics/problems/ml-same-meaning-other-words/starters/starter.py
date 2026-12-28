import sys
import numpy as np


def meaning_scores(vectors, originals, simples, human):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def text():
        nonlocal at
        size = int(data[at])
        at += 1 + size
        return np.array(data[at - size:at], dtype=np.int64)

    for _ in range(int(data[0])):
        V, d, M = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        vectors = np.array(data[at:at + V * d], dtype=np.float64).reshape(V, d)
        at += V * d
        originals, simples = [], []
        for _ in range(M):
            originals.append(text())
            simples.append(text())
        human = np.array(data[at:at + M], dtype=np.float64)
        at += M
        f, rho = meaning_scores(vectors, originals, simples, human)
        print(" ".join("%.6f" % v for v in list(f) + [rho]))


main()
