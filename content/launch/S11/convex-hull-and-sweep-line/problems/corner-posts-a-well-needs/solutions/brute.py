import sys


def turn(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def inside(poly, p):
    return all(turn(poly[i - 1], poly[i], p) >= 0 for i in range(len(poly)))


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nums = [int(v) for v in data[2:]]
    pts = [(nums[2 * i], nums[2 * i + 1]) for i in range(n + q)]
    poly = pts[:n]
    for well in pts[n:]:
        if not inside(poly, well):
            print(-1)
            continue
        print(sum(1 for i in range(n) if not inside(poly[:i] + poly[i + 1:], well)))


main()
