import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        x = [float(v) for v in data[at:at + n]]
        at += n
        a = [int(v) for v in data[at:at + q]]
        at += q
        b = [int(v) for v in data[at:at + q]]
        at += q
        for i, j in zip(a, b):
            part = x[i:j + 1]
            mean = math.fsum(part) / len(part)
            var = math.fsum((v - mean) ** 2 for v in part) / len(part)
            print("%.6f %.6f" % (mean, var))


main()
