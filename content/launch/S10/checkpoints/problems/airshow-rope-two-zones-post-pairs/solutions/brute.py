import sys


def main():
    data = sys.stdin.read().split()
    n, p, q = int(data[0]), int(data[1]), int(data[2])
    pts = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    total = sum(cross(pts[0], pts[i], pts[i + 1]) for i in range(1, n - 1))
    good = 0
    for i in range(n):
        area = 0
        for step in range(2, n):
            area += cross(pts[i], pts[(i + step - 1) % n], pts[(i + step) % n])
            if area >= p and total - area >= q:
                good += 1
    print(good)


main()
