import sys


def turn(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def doubled_hull(pts):
    pts = sorted(set(pts))
    out = []
    for seq in (pts, pts[::-1]):
        part = []
        for p in seq:
            while len(part) >= 2 and turn(part[-2], part[-1], p) <= 0:
                part.pop()
            part.append(p)
        out += part[:-1]
    return sum(out[i - 1][0] * out[i][1] - out[i - 1][1] * out[i][0] for i in range(len(out)))


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nums = [int(v) for v in data[2:]]
    pts = [(nums[2 * i], nums[2 * i + 1]) for i in range(n + q)]
    for new in pts[n:]:
        print(doubled_hull(pts[:n] + [new]))


main()
