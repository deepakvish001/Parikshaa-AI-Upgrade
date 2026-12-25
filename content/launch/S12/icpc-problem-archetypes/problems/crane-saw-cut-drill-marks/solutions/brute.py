import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    pts = [(data[1 + 2 * k], data[2 + 2 * k]) for k in range(n)]

    def side(a, b, p):
        return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])

    inside = []
    for x in range(min(p[0] for p in pts), max(p[0] for p in pts) + 1):
        for y in range(min(p[1] for p in pts), max(p[1] for p in pts) + 1):
            if all(side(pts[k], pts[(k + 1) % n], (x, y)) > 0 for k in range(n)):
                inside.append((x, y))
    best = None
    for i in range(n):
        for j in range(i + 2, n):
            if i == 0 and j == n - 1:
                continue
            left = right = 0
            for p in inside:
                s = side(pts[i], pts[j], p)
                if s > 0:
                    left += 1
                elif s < 0:
                    right += 1
            gap = abs(left - right)
            if best is None or gap < best:
                best = gap
    print(best)


main()
