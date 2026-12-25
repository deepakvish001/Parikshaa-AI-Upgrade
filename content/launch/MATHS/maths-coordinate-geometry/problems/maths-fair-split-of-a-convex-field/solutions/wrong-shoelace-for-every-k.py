import sys


def twice(p):
    return abs(sum(a * d - c * b for (a, b), (c, d) in zip(p, p[1:] + p[:1])))


def main():
    v = list(map(int, sys.stdin.read().split()))
    pts = list(zip(v[1::2], v[2::2]))
    n = len(pts)
    best = min((abs(twice(pts[:k]) - twice(pts[k - 1 :] + pts[:1])), k) for k in range(3, n))
    print(best[1], best[0])


main()
