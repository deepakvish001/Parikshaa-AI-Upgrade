import sys


def place(px, py, poly):
    inside = False
    for i in range(len(poly)):
        ax, ay = poly[i - 1]
        bx, by = poly[i]
        side = (bx - ax) * (py - ay) - (by - ay) * (px - ax)
        if side == 0 and min(ax, bx) <= px <= max(ax, bx) and min(ay, by) <= py <= max(ay, by):
            return "edge"
        if (ay > py) != (by > py) and (side > 0) == (by > ay):
            inside = not inside
    return "in" if inside else "out"


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    outer = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    start = 2 + 2 * n
    pond = [(data[start + 2 * i], data[start + 2 * i + 1]) for i in range(data[start - 1])]
    total = 0
    for x in range(min(p[0] for p in outer), max(p[0] for p in outer) + 1):
        for y in range(min(p[1] for p in outer), max(p[1] for p in outer) + 1):
            if place(x, y, outer) == "in" and place(x, y, pond) == "out":
                total += 1
    print(total)


main()
