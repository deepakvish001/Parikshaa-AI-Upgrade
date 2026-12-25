import sys
from math import atan2


def farthest_square(letters):
    # letters[i] is a list of (dx, dy). Return the largest x*x + y*y over one move from each letter.
    def half(points):
        chain = []
        for x, y in points:
            while len(chain) > 1:
                (ax, ay), (bx, by) = chain[-2], chain[-1]
                if (bx - ax) * (y - ay) - (by - ay) * (x - ax) > 0:
                    break
                chain.pop()
            chain.append((x, y))
        return chain

    pick = [max(moves, key=lambda m: m[0] ** 2 + m[1] ** 2) for moves in letters]
    gx = sum(m[0] for m in pick)
    gy = sum(m[1] for m in pick)
    for _ in range(3):
        for i, moves in enumerate(letters):
            ox, oy = gx - pick[i][0], gy - pick[i][1]
            pick[i] = max(moves, key=lambda m: (ox + m[0]) ** 2 + (oy + m[1]) ** 2)
            gx, gy = ox + pick[i][0], oy + pick[i][1]
    return gx * gx + gy * gy
    px = py = 0
    edges = []
    for moves in letters:
        points = sorted(set(moves))
        px += points[0][0]
        py += points[0][1]
        if len(points) > 1:
            hull = half(points)[:-1] + half(points[::-1])[:-1]
            for i, (x, y) in enumerate(hull):
                u, v = hull[(i + 1) % len(hull)]
                edges.append((u - x, v - y))
    edges.sort(key=lambda e: atan2(-e[0], e[1]))  # angles from just past "down", anticlockwise
    best = px * px + py * py
    for i, (dx, dy) in enumerate(edges):
        px, py = px + dx, py + dy
        best = max(best, px * px + py * py)  # viz: walk
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    at = 1
    letters = []
    for _ in range(data[0]):
        c = data[at]
        letters.append([(data[at + 1 + 2 * j], data[at + 2 + 2 * j]) for j in range(c)])
        at += 1 + 2 * c
    print(farthest_square(letters))


main()
