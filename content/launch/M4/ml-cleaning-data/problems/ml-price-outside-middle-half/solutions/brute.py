import sys


def quartile(xs, quarters):
    place = quarters * (len(xs) - 1)
    j, rest = place // 4, place % 4
    if rest == 0:
        return float(xs[j])
    return xs[j] + (xs[j + 1] - xs[j]) * rest / 4


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c, k = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rows = [[int(x) for x in data[at + i * c:at + i * c + c]] for i in range(n)]
        at += n * c
        lows, highs = [], []
        for j in range(c):
            xs = sorted(row[j] for row in rows)
            a, b = quartile(xs, 1), quartile(xs, 3)
            lows.append(a - k * (b - a))
            highs.append(b + k * (b - a))
        print(" ".join("%.6f" % x for x in lows))
        print(" ".join("%.6f" % x for x in highs))
        for row in rows:
            print(" ".join("1" if x < lo or x > hi else "0" for x, lo, hi in zip(row, lows, highs)))


main()
