import sys
import numpy as np


def judge_by_others(mess, rice, fallback):
    _, g = np.unique(mess, return_inverse=True)
    count = np.bincount(g)[g]
    total = np.zeros(int(g.max()) + 1)
    total[g] += rice
    total = total[g]
    guess = np.where(count > 1, (total - rice) / np.maximum(count - 1, 1), float(fallback))
    honest = np.mean((rice - guess) ** 2)
    kind = np.mean((rice - total / count) ** 2)
    return guess, honest, kind


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, fallback = int(data[at]), int(data[at + 1])
        at += 2
        mess = data[at:at + n].copy()
        rice = data[at + n:at + 2 * n].copy()
        at += 2 * n
        guess, honest, kind = judge_by_others(mess, rice, fallback)
        print(" ".join("%.6f" % x for x in guess))
        print("%.6f %.6f" % (honest, kind))


main()
