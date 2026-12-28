import sys
import math


def turn_until_diagonal(a):
    """Jacobi's rotations: eigenvalues, and eigenvectors as rows."""
    m = len(a)
    v = [[1.0 if i == j else 0.0 for j in range(m)] for i in range(m)]
    size = sum(x * x for row in a for x in row)
    for _ in range(60):
        if sum(a[i][j] ** 2 for i in range(m) for j in range(m) if i != j) <= 1e-28 * size:
            break
        for p in range(m):
            for q in range(p + 1, m):
                if a[p][q] == 0:
                    continue
                angle = 0.5 * math.atan2(2 * a[p][q], a[q][q] - a[p][p])
                c, s = math.cos(angle), math.sin(angle)
                for i in range(m):
                    a[i][p], a[i][q] = c * a[i][p] - s * a[i][q], s * a[i][p] + c * a[i][q]
                for i in range(m):
                    a[p][i], a[q][i] = c * a[p][i] - s * a[q][i], s * a[p][i] + c * a[q][i]
                    v[p][i], v[q][i] = c * v[p][i] - s * v[q][i], s * v[p][i] + c * v[q][i]
    return [a[i][i] for i in range(m)], v


def draw_map(table):
    n = len(table)
    sq = [[x * x for x in row] for row in table]
    row = [sum(r) / n for r in sq]
    whole = sum(row) / n
    b = [[-0.5 * (sq[i][j] - row[i] - row[j] + whole) for j in range(n)] for i in range(n)]
    values, vectors = turn_until_diagonal(b)
    points = [[0.0, 0.0] for _ in range(n)]
    for axis, (value, v) in enumerate(sorted(zip(values, vectors), key=lambda p: -p[0])[:2]):
        if value <= 1e-6:
            continue
        top = max(abs(x) for x in v)
        lead = next(x for x in v if abs(x) > top - 1e-9)
        sign = -1 if lead < 0 else 1
        for i in range(n):
            points[i][axis] = sign * math.sqrt(value) * v[i]
    worst = 0.0
    for i in range(n):
        for j in range(n):
            worst = max(worst, abs(table[i][j] - math.dist(points[i], points[j])))
    return points, worst


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        table = [[float(x) for x in data[at + i * n:at + i * n + n]] for i in range(n)]
        at += n * n
        points, worst = draw_map(table)
        for x, y in points:
            print("%.6f %.6f" % (x, y))
        print("%.6f" % worst)


main()
