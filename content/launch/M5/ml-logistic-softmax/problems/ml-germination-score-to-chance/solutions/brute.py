import sys
import math


def one(z):
    small = math.exp(-abs(z))
    near = -math.log1p(small)
    far = near - abs(z)
    if z >= 0:
        return 1 / (1 + small), near, far
    return small / (1 + small), far, near


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        rows = [one(float(x)) for x in data[at + 1:at + 1 + n]]
        at += 1 + n
        for k in range(3):
            print(" ".join("%.9f" % r[k] for r in rows))


main()
