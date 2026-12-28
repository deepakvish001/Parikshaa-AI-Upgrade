import sys
import math


def chance_at_most(x, weights, means, sds):
    total = 0.0
    for w, a, s in zip(weights, means, sds):
        total += w * (1 + math.erf((x - a) / (s * math.sqrt(2))))
    return total / (2 * sum(weights))


def rain_marks(weights, means, sds, chances):
    out = []
    for q in chances:
        x = -500.0
        step = 100.0
        while step > 1e-9:
            while chance_at_most(x + step, weights, means, sds) < q:
                x += step
            step /= 10
        out.append(x)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        at += 2
        weights = [int(x) for x in data[at:at + k]]
        at += k
        means = [float(x) for x in data[at:at + k]]
        at += k
        sds = [float(x) for x in data[at:at + k]]
        at += k
        chances = [float(x) for x in data[at:at + m]]
        at += m
        print(" ".join("%.9f" % x for x in rain_marks(weights, means, sds, chances)))


main()
