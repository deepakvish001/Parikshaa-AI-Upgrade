import sys
import math


def right_side(a, b):
    """Area of the bell with mean 0 and sd 1 from a to b, 0 <= a <= b, by thin strips."""
    b = min(b, a + 40 / (a + 1))
    parts = 2000
    step = (b - a) / parts
    total = 0.0
    for i in range(parts + 1):
        z = a + i * step
        weight = 1 if i in (0, parts) else (4 if i % 2 else 2)
        total += weight * math.exp(-z * z / 2)
    return total * step / 3 / math.sqrt(2 * math.pi)


def between_marks(mean, sd, first, second):
    heights, chances = [], []
    for x, y in zip(first, second):
        heights.append(math.exp(-((x - mean) / sd) ** 2 / 2) / (sd * math.sqrt(2 * math.pi)))
        a, b = sorted(((x - mean) / sd, (y - mean) / sd))
        if a == b:
            chances.append(0.0)
        elif a >= 0:
            chances.append(right_side(a, b))
        elif b <= 0:
            chances.append(right_side(-b, -a))
        else:
            chances.append(right_side(0, -a) + right_side(0, b))
    return heights, chances


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mean, sd = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        first = [float(x) for x in data[at:at + n]]
        at += n
        second = [float(x) for x in data[at:at + n]]
        at += n
        for row in between_marks(mean, sd, first, second):
            print(" ".join("%.9e" % x for x in row))


main()
