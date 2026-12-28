import sys


def one(z, name):
    if name == "relu":
        return z if z > 0 else 0.0
    if z > 40:
        return 1.0
    if z < -40:
        return 0.0 if name == "sigmoid" else -1.0
    up, down = math.exp(z), math.exp(-z)
    if name == "sigmoid":
        return up / (up + 1.0)
    return (up - down) / (up + down)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        name, n = data[at], int(data[at + 1])
        at += 2
        print(" ".join("%.6f" % one(float(v), name) for v in data[at:at + n]))
        at += n


import math
main()
