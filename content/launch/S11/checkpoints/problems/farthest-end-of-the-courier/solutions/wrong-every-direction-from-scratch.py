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

    ways = set()
    for moves in letters:
        for i in range(len(moves)):
            x, y = moves[i]
            u, v = moves[i - 1]
            ways.add((y - v, u - x))
            ways.add((v - y, x - u))
            ways.add((u + x, v + y))
    found = 0
    for ux, uy in ways:
        gx = gy = 0
        for moves in letters:
            dx, dy = max(moves, key=lambda m: m[0] * ux + m[1] * uy)
            gx, gy = gx + dx, gy + dy
        found = max(found, gx * gx + gy * gy)
    return found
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
