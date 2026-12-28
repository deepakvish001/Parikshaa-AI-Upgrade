import sys
import math


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def right_angles(rows):
    n = len(rows[0])
    cols = [list(c) for c in zip(*rows)]
    turn = [[1.0 if i == j else 0.0 for i in range(n)] for j in range(n)]
    tiny = 1e-28 * sum(dot(c, c) for c in cols)
    for _ in range(80):
        moved = False
        for i in range(n):
            for j in range(i):
                a, b, g = dot(cols[i], cols[i]), dot(cols[j], cols[j]), dot(cols[i], cols[j])
                if min(a, b) <= tiny or abs(g) <= 1e-15 * math.sqrt(a * b):
                    continue
                moved = True
                z = (b - a) / (2 * g)
                tan = (1 if z >= 0 else -1) / (abs(z) + math.sqrt(1 + z * z))
                c = 1 / math.sqrt(1 + tan * tan)
                s = c * tan
                for T in (cols, turn):
                    p, q = T[i], T[j]
                    T[i] = [c * x - s * y for x, y in zip(p, q)]
                    T[j] = [s * x + c * y for x, y in zip(p, q)]
        if not moved:
            break
    return sorted(zip(cols, turn), key=lambda pair: -dot(pair[0], pair[0]))


def closest_table(A, k):
    m, n = len(A), len(A[0])
    rest = [row[:] for row in A]
    for _ in range(50):
        big = 0.0
        for i in range(m):
            mean = sum(rest[i]) / n
            big = max(big, abs(mean))
            rest[i] = [x - mean for x in rest[i]]
        for j in range(n):
            mean = sum(rest[i][j] for i in range(m)) / m
            big = max(big, abs(mean))
            for i in range(m):
                rest[i][j] -= mean
        if big < 1e-13:
            break
    # what the k strongest layers cannot explain is the sum of all the others
    weak = right_angles(rest)[k:]
    left = [[sum(u[i] * v[j] for u, v in weak) for j in range(n)] for i in range(m)]
    T = [[a - b for a, b in zip(x, y)] for x, y in zip(A, left)]
    return T, math.sqrt(sum(x * x for row in left for x in row))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, k = [int(x) for x in data[at:at + 3]]
        at += 3
        A = []
        for _ in range(m):
            A.append([float(x) for x in data[at:at + n]])
            at += n
        T, left = closest_table(A, k)
        print("%.5f" % left)
        for row in T:
            print(" ".join("%.5f" % x for x in row))


main()
