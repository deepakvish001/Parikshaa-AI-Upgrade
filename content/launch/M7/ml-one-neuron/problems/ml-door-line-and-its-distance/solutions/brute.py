import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, b = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        w = [float(v) for v in data[at:at + d]]
        at += d
        square = sum(v * v for v in w)
        for _ in range(n):
            x = [float(v) for v in data[at:at + d]]
            at += d
            z = b + sum(p * q for p, q in zip(x, w))
            near = x
            if square > 0:
                near = [p - z / square * q for p, q in zip(x, w)]
            far = math.sqrt(sum((p - q) ** 2 for p, q in zip(x, near)))
            if z < 0:
                far = -far
            print(" ".join("%.6f" % v for v in [far] + near))


main()
