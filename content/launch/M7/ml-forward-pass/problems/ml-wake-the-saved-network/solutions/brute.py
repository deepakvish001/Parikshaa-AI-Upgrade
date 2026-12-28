import sys
import math


def bend(name, z):
    if name == "relu":
        return z if z > 0 else 0.0
    if name == "tanh":
        return math.tanh(z)
    if name == "sigmoid":
        return 1 / (1 + math.exp(-z)) if z >= 0 else math.exp(z) / (1 + math.exp(z))
    return z


def main():
    data = sys.stdin.read().split()
    data.reverse()
    for _ in range(int(data.pop())):
        m, n = int(data.pop()), int(data.pop())
        sizes = [int(data.pop()) for _ in range(m + 1)]
        acts = [data.pop() for _ in range(m)]
        flags = [data.pop() == "1" for _ in range(m)]
        layers = []
        for k in range(m):
            units = [[float(data.pop()) for _ in range(sizes[k])] for _ in range(sizes[k + 1])]
            bias = [float(data.pop()) if flags[k] else 0.0 for _ in range(sizes[k + 1])]
            layers.append((acts[k], units, bias))
        for _ in range(n):
            a = [float(data.pop()) for _ in range(sizes[0])]
            for name, units, bias in layers:
                a = [bend(name, sum(w * v for w, v in zip(unit, a)) + b) for unit, b in zip(units, bias)]
            print(" ".join("%.6f" % v for v in a))


main()
