import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        w = [float(x) for x in data[at:at + d]]
        at += d
        loss, right, grad = 0.0, 0.0, [0.0] * d
        for _ in range(n):
            g = [int(x) for x in data[at:at + d]]
            b = [int(x) for x in data[at + d:at + 2 * d]]
            at += 2 * d
            high = sum(a * c for a, c in zip(g, w))
            low = sum(a * c for a, c in zip(b, w))
            m = high - low
            if m >= 0:
                small = math.exp(-m)
                loss += math.log1p(small)
                wrong = small / (1 + small)
            else:
                small = math.exp(m)
                loss += -m + math.log1p(small)
                wrong = 1 / (1 + small)
            if m > 0:
                right += 1
            elif m == 0:
                right += 0.5
            for j in range(d):
                grad[j] += wrong * (b[j] - g[j])
        print("%.8f %.8f" % (loss / n, right / n))
        print(" ".join("%.8f" % (x / n) for x in grad))


main()
