import sys


def turned_down(base, marks, factor, keep, span, steps):
    notched, smooth = [], []
    for s in steps:
        rate = base
        for m in marks:
            if s >= m:
                rate *= factor
        notched.append(rate)
        smooth.append(base * keep ** (s / span))
    return notched, smooth


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, q = int(data[at]), int(data[at + 1])
        base, factor, keep = (float(x) for x in data[at + 2:at + 5])
        span = int(data[at + 5])
        at += 6
        marks = [int(x) for x in data[at:at + m]]
        at += m
        steps = [int(x) for x in data[at:at + q]]
        at += q
        for row in turned_down(base, marks, factor, keep, span, steps):
            print(" ".join("%.12f" % x for x in row))


main()
