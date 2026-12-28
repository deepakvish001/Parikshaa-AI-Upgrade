import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lr, b = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        w = [float(v) for v in data[at:at + d]]
        at += d
        loss, slope_b, slope_w = 0.0, 0.0, [0.0] * d
        for _ in range(n):
            x = [float(v) for v in data[at:at + d]]
            y = int(data[at + d])
            at += d + 1
            z = b
            for j in range(d):
                z += x[j] * w[j]
            low = math.exp(-abs(z)) / (1 + math.exp(-abs(z)))
            p = 1 - low if z >= 0 else low
            loss += (p - y) ** 2 / n
            for j in range(d):
                slope_w[j] += 2 * (p - y) * low * (1 - low) * x[j] / n
            slope_b += 2 * (p - y) * low * (1 - low) / n
        new = [w[j] - lr * slope_w[j] for j in range(d)]
        print(" ".join("%.6f" % v for v in [loss, b - lr * slope_b] + new))


main()
