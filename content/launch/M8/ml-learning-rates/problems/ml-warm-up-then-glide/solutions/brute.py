import sys
import math


def rate_at(base, floor, warm, last, s):
    if s >= last:
        return floor
    if s < warm:
        return base * s / warm
    angle = math.pi * (s - warm) / (last - warm)
    return floor + (base - floor) * (1 + math.cos(angle)) / 2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        q, base, floor = int(data[at]), float(data[at + 1]), float(data[at + 2])
        warm, last = int(data[at + 3]), int(data[at + 4])
        at += 5
        print(" ".join("%.12f" % rate_at(base, floor, warm, last, int(x)) for x in data[at:at + q]))
        at += q


main()
