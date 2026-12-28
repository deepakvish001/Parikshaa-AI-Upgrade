import sys
import math


def squash(v):
    return 0.0 if v < -700 else 1.0 / (1.0 + math.exp(-v))


def push(v, move, name, c):
    if name == "add":
        return v + c, move
    if name == "times":
        return v * c, move * c
    if name == "square":
        return v * v, 2 * v * move
    if name == "relu":
        return (v, move) if v > 0 else (0.0, 0.0)
    if name == "exp":
        return math.exp(v), math.exp(v) * move
    return squash(v), squash(v) * squash(-v) * move


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        x, k = float(data[at]), int(data[at + 1])
        at += 2
        steps = [(data[at + 2 * i], float(data[at + 2 * i + 1])) for i in range(k)]
        at += 2 * k
        slopes, start = [], x
        for i in range(k + 1):
            v, move = start, 1.0
            for name, c in steps[i:]:
                v, move = push(v, move, name, c)
            slopes.append(move)
            if i < k:
                start = push(start, 0.0, *steps[i])[0]
        print("%.6f" % (start + 0.0))
        print(" ".join("%.6f" % (g + 0.0) for g in slopes))


main()
