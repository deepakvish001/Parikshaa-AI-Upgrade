import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1

    def row(n, kind):
        nonlocal at
        at += n
        return [kind(x) for x in data[at - n:at]]

    for _ in range(int(data[0])):
        m, n, d, base = row(4, int)
        seats = row(m + n, int)
        turned = []
        for p in seats:
            x = row(d, float)
            y = []
            for k in range(d // 2):
                a = p / math.pow(base, 2 * k / d)
                u, v = x[2 * k], x[2 * k + 1]
                y.append(u * math.cos(a) - v * math.sin(a))
                y.append(u * math.sin(a) + v * math.cos(a))
            turned.append(y)
        for i in range(m):
            print(" ".join("%.6f" % sum(a * b for a, b in zip(turned[i], turned[m + j])) for j in range(n)))


main()
