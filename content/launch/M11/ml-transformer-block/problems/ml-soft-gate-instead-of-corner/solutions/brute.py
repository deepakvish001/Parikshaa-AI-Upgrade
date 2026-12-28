import sys
import math


def bend(z, kind):
    if kind == "gelu":
        return z * 0.5 * math.erfc(-z / math.sqrt(2))
    if kind == "gelu_tanh":
        return z * 0.5 * (1 + math.tanh(math.sqrt(2 / math.pi) * (z + 0.044715 * z ** 3)))
    if z < -700:
        return 0.0
    return z / (1 + math.exp(-z))


def soft_layer(x, kind, multiple, weights):
    d = len(x[0])
    h = 4 * d
    if kind == "swiglu":
        h = 0
        while 3 * (h + 1) <= 8 * d:
            h += 1
        while h % multiple != 0:
            h += 1
    out = []
    last = len(weights) - h * d
    for row in x:
        mid = []
        for j in range(h):
            z = sum(row[i] * weights[i * h + j] for i in range(d))
            v = bend(z, kind)
            if kind == "swiglu":
                v *= sum(row[i] * weights[d * h + i * h + j] for i in range(d))
            mid.append(v)
        out.append([sum(mid[j] * weights[last + j * d + i] for j in range(h)) for i in range(d)])
    return h, out


def main():
    lines = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(lines))):
        n, d, kind, multiple, size = next(lines).split()
        x = [[float(v) for v in next(lines).split()] for _ in range(int(n))]
        weights = [float(v) for v in next(lines).split()]
        h, y = soft_layer(x, kind, int(multiple), weights)
        print(h)
        for row in y:
            print(" ".join("%.6f" % v for v in row))


main()
