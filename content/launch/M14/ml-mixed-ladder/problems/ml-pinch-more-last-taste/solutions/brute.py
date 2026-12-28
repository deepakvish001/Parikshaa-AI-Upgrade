import sys
import math


def pinch_effect(x, steps):
    answer = []
    for who in range(len(x)):
        pairs = [(v, 1.0 if i == who else 0.0) for i, v in enumerate(x)]
        for op, a, b in steps:
            (p, dp), (q, dq) = pairs[a], pairs[b]
            if op == "add":
                pairs.append((p + q, dp + dq))
            elif op == "mul":
                pairs.append((p * q, dp * q + p * dq))
            elif op == "max":
                pairs.append((q, dq) if q > p else (p, dp))
            else:
                pairs.append((math.tanh(p), dp / math.cosh(p) ** 2))
        answer.append(pairs[-1][1])
    return pairs[-1][0], answer


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        x = [float(v) for v in data[at:at + n]]
        at += n
        steps = []
        for _ in range(m):
            steps.append((data[at], int(data[at + 1]), int(data[at + 2])))
            at += 3
        last, pulls = pinch_effect(x, steps)
        print(" ".join("%.6f" % v for v in [last] + pulls))


main()
