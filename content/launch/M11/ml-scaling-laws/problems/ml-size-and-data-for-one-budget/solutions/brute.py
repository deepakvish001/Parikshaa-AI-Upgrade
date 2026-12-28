import sys
import math


def loss_at(E, A, alpha, B, beta, C, n):
    d = C / (6 * n)
    return E + A / n ** alpha + B / d ** beta


def best_size(A, alpha, B, beta, C):
    lo, hi = -20.0, 100.0
    for _ in range(200):
        mid = (lo + hi) / 2
        n = math.exp(mid)
        d = C / 6 / n
        gain = alpha * A * n ** (-alpha)
        harm = beta * B * d ** (-beta)
        if gain > harm:
            lo = mid
        else:
            hi = mid
    return math.exp(lo)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        E, A, alpha, B, beta, C = [float(x) for x in data[at:at + 6]]
        m = int(data[at + 6])
        at += 7
        sizes = [float(x) for x in data[at:at + m]]
        at += m
        n = best_size(A, alpha, B, beta, C)
        low = loss_at(E, A, alpha, B, beta, C, n)
        grow = best_size(A, alpha, B, beta, 10 * C) / n
        print("%.6f %.6f %.6f %.6f" % (math.log10(n), math.log10(C / (6 * n)), low, grow))
        print(" ".join("%.6f" % (loss_at(E, A, alpha, B, beta, C, s) - low) for s in sizes))


main()
