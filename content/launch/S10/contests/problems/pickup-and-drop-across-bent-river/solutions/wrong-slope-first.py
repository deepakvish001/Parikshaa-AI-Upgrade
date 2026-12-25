import sys


def drone_orders(river, orders):
    # river is a list of (x, y) from west to east, orders is a list of (px, py, dx, dy).
    xs = [point[0] for point in river]

    def side(px, py):
        lo, hi = 0, len(river) - 2
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if xs[mid] <= px:
                lo = mid
            else:
                hi = mid - 1
        (ax, ay), (bx, by) = river[lo], river[lo + 1]
        slope = (by - ay) / (bx - ax)
        cross = py - (ay + slope * (px - ax))
        return (cross > 0) - (cross < 0)

    total = 0
    for px, py, qx, qy in orders:
        if side(px, py) * side(qx, qy) < 0:
            total += 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[0]
    river = [(data[i], data[i + 1]) for i in range(1, 2 * k + 1, 2)]
    n = data[2 * k + 1]
    start = 2 * k + 2
    orders = [tuple(data[i:i + 4]) for i in range(start, start + 4 * n, 4)]
    print(drone_orders(river, orders))


main()
