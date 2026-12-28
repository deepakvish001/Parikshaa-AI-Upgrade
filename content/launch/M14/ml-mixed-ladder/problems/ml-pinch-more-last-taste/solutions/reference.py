import sys
import math
import numpy as np


def pinch_effect(x, steps):
    n = len(x)
    value = [float(v) for v in x]
    for op, a, b in steps:
        if op == "add":
            value.append(value[a] + value[b])
        elif op == "mul":
            value.append(value[a] * value[b])
        elif op == "max":
            value.append(max(value[a], value[b]))
        else:
            value.append(math.tanh(value[a]))
    pull = [0.0] * len(value)
    pull[-1] = 1.0
    for k in range(len(steps) - 1, -1, -1):
        op, a, b = steps[k]
        p = pull[n + k]
        if op == "add":
            pull[a] += p
            pull[b] += p
        elif op == "mul":
            pull[a] += p * value[b]
            pull[b] += p * value[a]
        elif op == "max":
            pull[a if value[a] >= value[b] else b] += p
        else:
            pull[a] += p * (1.0 - value[n + k] ** 2)
    return value[-1], np.array(pull[:n])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        steps = []
        for _ in range(m):
            steps.append((data[at], int(data[at + 1]), int(data[at + 2])))
            at += 3
        last, pulls = pinch_effect(x, steps)
        print(" ".join("%.6f" % v for v in [last] + list(pulls)))


main()
