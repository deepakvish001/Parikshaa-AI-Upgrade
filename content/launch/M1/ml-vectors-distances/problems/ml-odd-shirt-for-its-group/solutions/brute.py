import sys
import math


def odd_shirt(shirts, size, centres, m):
    d = len(m)
    odd = []
    for x, s in zip(shirts, size):
        c = centres[s]
        total = 0.0
        for i in range(d):
            for j in range(d):
                total += (x[i] - c[i]) * m[i][j] * (x[j] - c[j])
        odd.append(math.sqrt(max(total, 0.0)))
    top = max(odd)
    for r in range(len(odd)):
        if odd[r] >= top - 1e-9:
            return r, odd


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, g, d = (int(v) for v in data[at:at + 3])
        at += 3
        rows = [[float(v) for v in data[at + i * d:at + (i + 1) * d]] for i in range(g + d)]
        at += (g + d) * d
        size, shirts = [], []
        for _ in range(n):
            size.append(int(data[at]))
            shirts.append([float(v) for v in data[at + 1:at + 1 + d]])
            at += 1 + d
        r, odd = odd_shirt(shirts, size, rows[:g], rows[g:])
        print(r)
        print(" ".join("%.6f" % v for v in odd))


main()
