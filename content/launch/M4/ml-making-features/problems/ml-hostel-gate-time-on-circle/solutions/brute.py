import sys
import math


def days_in(year):
    leap = year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)
    return [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def gate_features(stamps, gate):
    out = []
    for year, month, day, hour, minute in stamps:
        lengths = days_in(year)
        before = day - 1
        for i in range(month - 1):
            before += lengths[i]
        now = hour * 60 + minute
        gap = 0
        while (now + gap) % 1440 != gate and (now - gap) % 1440 != gate:
            gap += 1
        a = 2 * math.pi * now / 1440
        b = 2 * math.pi * before / sum(lengths)
        out.append((math.sin(a), math.cos(a), math.sin(b), math.cos(b), float(gap)))
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, gate = data[at], data[at + 1]
        at += 2
        stamps = []
        for _ in range(n):
            stamps.append(data[at:at + 5])
            at += 5
        for row in gate_features(stamps, gate):
            print(" ".join("%.6f" % v for v in row))


main()
