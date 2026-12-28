import sys
import math


def late_minutes(draws, marks, mean):
    delays = []
    for u in draws:
        lo, hi = 0.0, 20.0 * mean
        for _ in range(100):
            mid = (lo + hi) / 2
            if math.exp(-mid / mean) > 1 - u:
                lo = mid
            else:
                hi = mid
        delays.append(lo)
    chances = []
    for x in marks:
        chances.append(0.0 if x < 0 else 1 - 1 / math.exp(min(700.0, x / mean)))
    return delays, chances


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, mean = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        draws = [float(x) for x in data[at:at + n]]
        at += n
        marks = [float(x) for x in data[at:at + k]]
        at += k
        for row in late_minutes(draws, marks, mean):
            print(" ".join("%.9f" % x for x in row))


main()
