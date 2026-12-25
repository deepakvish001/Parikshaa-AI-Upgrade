import sys


def least_damage(n, C, a):
    # a[i] is the water of day i + 1. Return the smallest total damage.
    def straight(p, q):
        days = q[0] - p[0]
        small, extra = divmod(q[1] - p[1], days)
        return (days - extra) * small * small + extra * (small + 1) * (small + 1)

    corner = (0, 0)  # the last bend that can no longer change
    walls = [[corner], [corner]]  # hull of the lower wall and of the upper wall, from the corner on
    start = [0, 0]  # where the corner stands in each list
    damage = total = 0
    for day in range(1, n + 1):
        total += a[day - 1]
        lowest = total if day == n else max(0, total - C)
        for side, y, sign in ((0, lowest, 1), (1, total, -1)):
            mine, other = walls[side], walls[1 - side]
            while len(mine) - start[side] > 1:
                (px, py), (qx, qy) = mine[-2], mine[-1]
                if sign * ((qy - py) * (day - qx) - (y - qy) * (qx - px)) > 0:
                    break
                mine.pop()
            if len(mine) - start[side] == 1:
                while len(other) - start[1 - side] > 1:
                    nx, ny = other[start[1 - side] + 1]
                    if sign * ((y - corner[1]) * (nx - corner[0]) - (ny - corner[1]) * (day - corner[0])) <= 0:
                        break
                    damage += straight(corner, (nx, ny))
                    corner = (nx, ny)
                    start[1 - side] += 1
                mine[-1] = corner
            mine.append((day, y))  # viz: wall
    return damage + straight(corner, (n, total))


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(least_damage(data[0], data[1], data[2:]))


main()
