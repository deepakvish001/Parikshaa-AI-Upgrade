import sys
import numpy as np


def chain_slopes(x, steps):
    entered = []
    v = x
    for name, c in steps:
        entered.append(v)
        if name == "add":
            v = v + c
        elif name == "times":
            v = v * c
        elif name == "square":
            v = v * v
        elif name == "relu":
            v = max(0.0, v)
        elif name == "exp":
            v = float(np.exp(v))
        else:
            v = sigmoid(v)
    slopes = [1.0]
    for (name, c), u in zip(reversed(steps), reversed(entered)):
        if name == "add":
            local = 1.0
        elif name == "times":
            local = c
        elif name == "square":
            local = 2 * u
        elif name == "relu":
            local = 1.0 if u > 0 else 0.0
        elif name == "exp":
            local = float(np.exp(u))
        else:
            local = float(np.exp(np.float64(-u)) / (1 + np.exp(np.float64(-u))) ** 2)
        slopes.append(slopes[-1] * local)
    return v, slopes[::-1]


def sigmoid(v):
    small = float(np.exp(-abs(v)))
    return 1 / (1 + small) if v >= 0 else small / (1 + small)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        x, k = float(data[at]), int(data[at + 1])
        at += 2
        steps = [(data[at + 2 * i], float(data[at + 2 * i + 1])) for i in range(k)]
        at += 2 * k
        y, slopes = chain_slopes(x, steps)
        print("%.6f" % (y + 0.0))
        print(" ".join("%.6f" % (g + 0.0) for g in slopes))


main()
