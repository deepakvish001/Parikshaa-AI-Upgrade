import sys
import math


def tune_angle(a, b):
    if not any(a) or not any(b):
        return 0.0, 90.0
    along = 0.0
    for x, y in zip(a, b):
        along += x * y
    across = 0.0
    for i in range(len(a)):
        for j in range(i):
            across += (a[i] * b[j] - a[j] * b[i]) ** 2
    across = math.sqrt(across)
    return along / math.hypot(along, across), math.degrees(math.atan2(across, along))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        a = [float(x) for x in data[at + 1:at + 1 + n]]
        b = [float(x) for x in data[at + 1 + n:at + 1 + 2 * n]]
        at += 1 + 2 * n
        print("%.6f %.6f" % tune_angle(a, b))


main()
