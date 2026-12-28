import sys
import numpy as np


def split_budget(E, A, alpha, B, beta, C, sizes):
    both = alpha + beta
    ratio = (alpha * A) / (beta * B)
    best_n = (ratio * (C / 6.0) ** beta) ** (1.0 / both)
    best_d = C / (6.0 * best_n)
    loss = E + A / best_n ** alpha + B / best_d ** beta
    grow = 10.0 ** (alpha / both)
    tokens = C / (6.0 * sizes)
    extra = E + A / sizes ** alpha + B / tokens ** beta - loss
    return best_n, best_d, loss, grow, extra


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        E, A, alpha, B, beta, C = [float(x) for x in data[at:at + 6]]
        m = int(data[at + 6])
        at += 7
        sizes = np.array(data[at:at + m], dtype=np.float64)
        at += m
        n, d, loss, grow, extra = split_budget(E, A, alpha, B, beta, C, sizes)
        print("%.6f %.6f %.6f %.6f" % (np.log10(n), np.log10(d), loss, grow))
        print(" ".join("%.6f" % x for x in extra))


main()
