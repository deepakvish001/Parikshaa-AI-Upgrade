import sys
import math


def chance(z):
    if z >= 0:
        return 1 / (1 + math.exp(-z))
    return math.exp(z) / (1 + math.exp(z))


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        k, d, lr = int(next(data)), int(next(data)), float(next(data))
        w = [float(next(data)) for _ in range(d)]
        losses = []
        for _ in range(k):
            m = int(next(data))
            total = 0.0
            move = [0.0] * d
            for _ in range(m):
                x = [float(next(data)) for _ in range(d)]
                late = next(data) == "1"
                z = sum(p * q for p, q in zip(x, w))
                right = z if late else -z
                total += max(-right, 0) + math.log1p(math.exp(-abs(right)))
                for j in range(d):
                    move[j] += (chance(z) - late) * x[j]
            losses.append(total / m)
            w = [w[j] - lr * move[j] / m for j in range(d)]
        print(" ".join("%.6f" % v for v in w))
        print(" ".join("%.6f" % v for v in losses))


main()
