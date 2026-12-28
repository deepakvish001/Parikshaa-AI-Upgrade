import sys
import math


def row_answer(z, v, tau):
    k = len(z)
    p = []
    for i in range(k):
        total = 0.0
        for j in range(k):
            total += math.exp(min(700.0, (z[j] - z[i]) / tau))
        p.append(1.0 / total)
    table = [[((p[i] if i == j else 0.0) - p[i] * p[j]) / tau for j in range(k)] for i in range(k)]
    return p, [sum(table[i][j] * v[j] for j in range(k)) for i in range(k)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, tau = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        nums = [float(x) for x in data[at:at + 2 * n * k]]
        at += 2 * n * k
        for r in range(n):
            z = nums[r * k:(r + 1) * k]
            v = nums[(n + r) * k:(n + r + 1) * k]
            for out in row_answer(z, v, tau):
                print(" ".join("%.9f" % x for x in out))


main()
