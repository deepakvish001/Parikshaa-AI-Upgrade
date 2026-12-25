import sys


def best_cut(discs):
    # discs is a list of (y, r). Return the largest total length.
    marks = sorted({y + s * r for y, r in discs for s in (-1, 1)})
    best = 0.0
    for low, high in [(marks[0], marks[-1])]:
        def total(t):
            return sum(2 * max(0.0, r * r - (t - y) * (t - y)) ** 0.5 for y, r in discs)
        a, b = float(low), float(high)
        for _ in range(100):
            m1, m2 = a + (b - a) / 3, b - (b - a) / 3
            if total(m1) < total(m2):
                a = m1
            else:
                b = m2
        return total(a)
        inside = []
        for _ in range(50):
            t = (a + b) / 2
            slope = 0.0
            for y, rr in inside:
                slope += (y - t) / (rr - (t - y) * (t - y)) ** 0.5
            if slope > 0:
                a = t
            else:
                b = t
        t = (a + b) / 2
        total = 0.0
        for y, rr in inside:
            total += 2 * max(0.0, rr - (t - y) * (t - y)) ** 0.5
        best = max(best, total)  # viz: gap
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    discs = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    print("%.9f" % best_cut(discs))


main()
