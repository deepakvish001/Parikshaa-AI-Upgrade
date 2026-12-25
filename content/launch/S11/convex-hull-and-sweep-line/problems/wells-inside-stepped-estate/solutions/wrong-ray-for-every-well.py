import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nums = [int(v) for v in data[2:]]
    pts = [(nums[2 * i], nums[2 * i + 1]) for i in range(n + q)]
    poly = pts[:n]
    for x, y in pts[n:]:
        on = inside = False
        for i in range(n):
            (ax, ay), (bx, by) = poly[i - 1], poly[i]
            if min(ax, bx) <= x <= max(ax, bx) and min(ay, by) <= y <= max(ay, by):
                on = True
            if ax == bx and ax > x and min(ay, by) <= y < max(ay, by):
                inside = not inside
        print("ON" if on else "IN" if inside else "OUT")


main()
