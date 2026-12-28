import sys
import math


def turn_until_diagonal(a):
    """Jacobi's rotations: eigenvalues, and eigenvectors as rows."""
    d = len(a)
    v = [[1.0 if i == j else 0.0 for j in range(d)] for i in range(d)]
    size = sum(x * x for row in a for x in row)
    for _ in range(60):
        if sum(a[i][j] ** 2 for i in range(d) for j in range(d) if i != j) <= 1e-28 * size:
            break
        for p in range(d):
            for q in range(p + 1, d):
                if a[p][q] == 0:
                    continue
                angle = 0.5 * math.atan2(2 * a[p][q], a[q][q] - a[p][p])
                c, s = math.cos(angle), math.sin(angle)
                for i in range(d):
                    a[i][p], a[i][q] = c * a[i][p] - s * a[i][q], s * a[i][p] + c * a[i][q]
                for i in range(d):
                    a[p][i], a[q][i] = c * a[p][i] - s * a[q][i], s * a[p][i] + c * a[q][i]
                    v[p][i], v[q][i] = c * v[p][i] - s * v[q][i], s * v[p][i] + c * v[q][i]
    return [a[i][i] for i in range(d)], v


def main_directions(rows, k):
    n, d = len(rows), len(rows[0])
    mean = [sum(r[j] for r in rows) / n for j in range(d)]
    cov = [[sum((r[a] - mean[a]) * (r[b] - mean[b]) for r in rows) / (n - 1) for b in range(d)] for a in range(d)]
    values, vectors = turn_until_diagonal(cov)
    pairs = sorted(zip(values, vectors), key=lambda p: -p[0])[:k]
    out = []
    for _, w in pairs:
        top = max(abs(x) for x in w)
        lead = next(x for x in w if abs(x) > top - 1e-9)
        out.append([-x for x in w] if lead < 0 else w)
    return [p[0] for p in pairs], out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, k = data[at:at + 3]
        at += 3
        rows = [data[at + i * d:at + i * d + d] for i in range(n)]
        at += n * d
        values, directions = main_directions(rows, k)
        for row in [values] + directions:
            print(" ".join("%.6f" % v for v in row))


main()
