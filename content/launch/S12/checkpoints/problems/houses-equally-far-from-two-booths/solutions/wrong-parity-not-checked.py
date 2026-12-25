import sys


def tied_houses(w, h, ax, ay, bx, by):
    # Return how many houses are as far from (ax, ay) as from (bx, by).
    if abs(ax - bx) < abs(ay - by):
        w, h, ax, ay, bx, by = h, w, ay, ax, by, bx  # viz: turn
    if ax > bx:
        ax, ay, bx, by = bx, by, ax, ay  # viz: left
    if ay > by:
        ay, by = h - ay, h - by  # viz: flip
    dx, dy = bx - ax, by - ay
    if dx % 2 and dy == 0:
        return 0
    if dy == 0:
        return h + 1  # viz: straight
    low, high = ay + 1, h - by + 1
    if dx == dy:
        total = dx - 1 + (ax + 1) * high + (w - bx + 1) * low  # viz: corners
    else:
        total = dy - 1 + low + high  # viz: line
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        print(tied_houses(*data[1 + 6 * i:7 + 6 * i]))


main()
