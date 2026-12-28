import sys


def keep_enough(s, n, d, percent):
    variances = [x * x / (n - 1) for x in s]
    total = sum(x * x for x in s)
    if total == 0:
        return variances, [0.0] * len(s), 0, d
    shares = [x * x / total for x in s]
    k = 1
    while sum(shares[:k]) < percent / 100 - 1e-9:
        k += 1
    stored = 0
    stored += n * k
    stored += d * k
    stored += d
    return variances, shares, k, stored


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, percent = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        r = min(n, d)
        s = [float(x) for x in data[at:at + r]]
        at += r
        variances, shares, k, stored = keep_enough(s, n, d, percent)
        print(" ".join("%.6f" % v for v in variances))
        print(" ".join("%.6f" % v for v in shares))
        print(k, stored)


main()
