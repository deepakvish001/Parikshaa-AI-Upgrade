import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, C, a = data[0], data[1], data[2:]
    hull, total, upper = [(0, 0)], 0, [0]
    for day in range(1, n + 1):
        total += a[day - 1]
        upper.append(total)
        y = total if day == n else max(0, total - C)
        while len(hull) > 1:
            (px, py), (qx, qy) = hull[-2], hull[-1]
            if (qy - py) * (day - qx) > (y - qy) * (qx - px):
                break
            hull.pop()
        hull.append((day, y))
    damage = before = 0
    for (px, py), (qx, qy) in zip(hull, hull[1:]):
        for day in range(px + 1, qx + 1):
            now = min(upper[day], py + (qy - py) * (day - px) // (qx - px))
            damage += (now - before) ** 2
            before = now
    print(damage)


main()
