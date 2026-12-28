import sys


def shortest_ditches(a, b, farms):
    dx, dy = b[0] - a[0], b[1] - a[1]
    feet, total = [], 0.0
    for px, py in farms:
        lo, hi = 0.0, 1.0
        for _ in range(100):
            mid = (lo + hi) / 2
            ahead = (px - a[0] - mid * dx) * dx + (py - a[1] - mid * dy) * dy
            if ahead > 0:
                lo = mid
            else:
                hi = mid
        x, y = a[0] + hi * dx, a[1] + hi * dy
        feet.append((x, y))
        total += ((px - x) ** 2 + (py - y) ** 2) ** 0.5
    return feet, total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        v = [float(x) for x in data[at + 1:at + 5 + 2 * n]]
        at += 5 + 2 * n
        farms = [(v[i], v[i + 1]) for i in range(4, len(v), 2)]
        feet, total = shortest_ditches(v[:2], v[2:4], farms)
        print("%.6f" % total)
        for x, y in feet:
            print("%.6f %.6f" % (x, y))


main()
