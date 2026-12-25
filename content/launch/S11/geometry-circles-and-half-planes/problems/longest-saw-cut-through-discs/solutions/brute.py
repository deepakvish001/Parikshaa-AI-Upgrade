import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    discs = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]

    def total(t):
        return sum(2 * max(0.0, r * r - (t - y) * (t - y)) ** 0.5 for y, r in discs)

    marks = sorted({y + s * r for y, r in discs for s in (-1, 1)})
    best = 0.0
    for low, high in zip(marks, marks[1:]):
        a, b = float(low), float(high)
        for _ in range(100):
            m1, m2 = a + (b - a) / 3, b - (b - a) / 3
            if total(m1) < total(m2):
                a = m1
            else:
                b = m2
        best = max(best, total(a))
    print("%.9f" % best)


main()
