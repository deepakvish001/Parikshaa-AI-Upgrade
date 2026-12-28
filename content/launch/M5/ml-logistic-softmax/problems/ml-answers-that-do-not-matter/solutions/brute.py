import sys
import math


def soft(z):
    return z + math.log1p(math.exp(-z)) if z > 0 else math.log1p(math.exp(z))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        b = float(data[at])
        w = [float(v) for v in data[at + 1:at + 1 + d]]
        at += 1 + d
        loss, slope_b, slopes = 0.0, 0.0, [0.0] * d
        for _ in range(n):
            x = [float(v) for v in data[at:at + d]]
            passed = data[at + d] == "1"
            at += d + 1
            z = b
            for j in range(d):
                z += w[j] * x[j]
            loss += soft(-z) if passed else soft(z)
            p = 1 / (1 + math.exp(-z)) if z > 0 else math.exp(z) / (1 + math.exp(z))
            miss = p - (1 if passed else 0)
            slope_b += miss
            for j in range(d):
                slopes[j] += miss * x[j]
        loss = loss / n + lam * sum(v * v for v in w) / 2
        print("%.9f %.9f" % (loss, slope_b / n))
        print(" ".join("%.9f" % (slopes[j] / n + lam * w[j]) for j in range(d)))


main()
