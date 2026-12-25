import sys
from itertools import combinations


def area2(points):
    total = 0
    for k in range(len(points)):
        ax, ay = points[k]
        bx, by = points[(k + 1) % len(points)]
        total += ax * by - ay * bx
    return abs(total)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    points = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    walls = [(a, b) for a in range(n) for b in range(a + 2, n) if not (a == 0 and b == n - 1)]
    best = 0
    whole = area2(points)
    first = min(walls, key=lambda w: abs(3 * area2(points[w[0]:w[1] + 1]) - whole))
    for (a, b), (c, d) in [(first, w) for w in walls if w != first]:
        one = list(range(a, b + 1))
        two = list(range(b, n)) + list(range(0, a + 1))
        if c in one and d in one:
            piece, other = one, two
        elif c in two and d in two:
            piece, other = two, one
        else:
            continue
        i, j = sorted((piece.index(c), piece.index(d)))
        rooms = [other, piece[i:j + 1], piece[j:] + piece[:i + 1]]
        best = max(best, min(area2([points[k] for k in room]) for room in rooms))
    print(best)


main()
