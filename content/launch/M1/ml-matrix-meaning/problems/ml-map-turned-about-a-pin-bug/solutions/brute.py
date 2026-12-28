import sys
import math


def turn_about_pin(points, pin, stretch, degrees):
    a = math.pi * degrees / 180.0
    out = []
    for x, y in points:
        right = (x - pin[0]) * stretch[0]
        up = (y - pin[1]) * stretch[1]
        out.append((pin[0] + right * math.cos(a) - up * math.sin(a), pin[1] + right * math.sin(a) + up * math.cos(a)))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        px, py, sx, sy, degrees = [float(v) for v in data[at + 1:at + 6]]
        at += 6
        points = []
        for _ in range(n):
            points.append((float(data[at]), float(data[at + 1])))
            at += 2
        for x, y in turn_about_pin(points, (px, py), (sx, sy), degrees):
            print("%.6f %.6f" % (round(x, 6) + 0.0, round(y, 6) + 0.0))


main()
