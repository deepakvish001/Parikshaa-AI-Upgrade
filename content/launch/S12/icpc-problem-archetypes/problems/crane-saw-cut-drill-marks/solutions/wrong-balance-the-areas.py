import sys
from math import gcd


def even_cut(xs, ys):
    n = len(xs)
    area = [0] * n
    edge = [0] * n
    for k in range(1, n):
        area[k] = area[k - 1] + xs[k - 1] * ys[k] - ys[k - 1] * xs[k]  # viz: walk
        edge[k] = edge[k - 1] + gcd(xs[k] - xs[k - 1], ys[k] - ys[k - 1])
    whole = area[n - 1] + xs[n - 1] * ys[0] - ys[n - 1] * xs[0]
    around = edge[n - 1] + gcd(xs[0] - xs[n - 1], ys[0] - ys[n - 1])
    inside = (whole - around) // 2 + 1
    best = None
    chosen = None
    j = 2
    for i in range(n - 2):
        last = n - 2 if i == 0 else n - 1
        if j < i + 2:
            j = i + 2
        base = -area[i] + edge[i] + 1
        x, y = xs[i], ys[i]
        while j < last and 2 * (area[j] - area[i] + xs[j] * y - ys[j] * x) < whole:
            j += 1
        for c in (j - 1, j):
            if c >= i + 2:
                skew = abs(2 * (area[c] - area[i] + xs[c] * y - ys[c] * x) - whole)
                gap = abs(base + area[c] + xs[c] * y - ys[c] * x - edge[c] - inside)  # viz: cut
                if chosen is None or skew < chosen:
                    chosen = skew
                    best = gap
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(even_cut(data[1:2 * n + 1:2], data[2:2 * n + 2:2]))


main()
