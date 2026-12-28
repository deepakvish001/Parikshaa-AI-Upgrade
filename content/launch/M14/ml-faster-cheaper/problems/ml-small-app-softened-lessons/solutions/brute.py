import sys
import math


def logs(scores, T):
    top = max(scores)
    total = math.fsum(math.exp((v - top) / T) for v in scores)
    return [(v - top) / T - math.log(total) for v in scores]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c, T, a = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        rows = [[float(v) for v in data[at + i * c:at + i * c + c]] for i in range(2 * n)]
        at += 2 * n * c
        y = [int(v) for v in data[at:at + n]]
        at += n
        parts, slopes = [], []
        for i in range(n):
            z, v = rows[i], rows[n + i]
            hard, small, big = logs(z, 1.0), logs(z, T), logs(v, T)
            slope = []
            for j in range(c):
                p, q = math.exp(big[j]), math.exp(small[j])
                parts.append(a * T * T * p * (big[j] - small[j]))
                g = a * T * T * (q - p) / T
                if y[i] >= 0:
                    g += (1 - a) * (math.exp(hard[j]) - (1 if j == y[i] else 0))
                slope.append(g / n)
            if y[i] >= 0:
                parts.append(-(1 - a) * hard[y[i]])
            slopes.append(slope)
        print("%.6f" % (math.fsum(parts) / n))
        for slope in slopes:
            print(" ".join("%.6f" % g for g in slope))


main()
