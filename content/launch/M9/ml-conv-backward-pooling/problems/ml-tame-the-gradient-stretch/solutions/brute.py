import sys


def build(w, O, C, n, m):
    A = [[0.0] * (C * n * m) for _ in range(O * n * m)]
    for o in range(O):
        for i in range(n):
            for j in range(m):
                row = A[(o * n + i) * m + j]
                for c in range(C):
                    for e, line in enumerate(w[o][c]):
                        for f, v in enumerate(line):
                            row[(c * n + (i + e) % n) * m + (j + f) % m] += v
    return A


def turn_columns(A):
    # returns the columns of A V and of V, where V is a rotation and the columns of A V are orthogonal
    left = [list(col) for col in zip(*A)]
    size = len(left)
    right = [[1.0 if r == c else 0.0 for r in range(size)] for c in range(size)]
    floor = 1e-16 * sum(v * v for col in left for v in col)
    for _ in range(60):
        moved = False
        for p in range(size):
            for q in range(p + 1, size):
                a, b = left[p], left[q]
                cross = sum(x * y for x, y in zip(a, b))
                if abs(cross) <= floor:
                    continue
                moved = True
                aa, bb = sum(x * x for x in a), sum(x * x for x in b)
                z = (bb - aa) / (2 * cross)
                tan = (1 if z >= 0 else -1) / (abs(z) + (1 + z * z) ** 0.5)
                cos = 1 / (1 + tan * tan) ** 0.5
                sin = cos * tan
                for box in (left, right):
                    a, b = box[p], box[q]
                    box[p] = [cos * x - sin * y for x, y in zip(a, b)]
                    box[q] = [sin * x + cos * y for x, y in zip(a, b)]
        if not moved:
            break
    return left, right


def stretch_of(columns):
    return max(sum(v * v for v in col) for col in columns) ** 0.5


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        O, C, kh, kw, n, m = map(int, data[at:at + 6])
        bound = float(data[at + 6])
        at += 7
        w = [[[[0.0] * kw for _ in range(kh)] for _ in range(C)] for _ in range(O)]
        for o in range(O):
            for c in range(C):
                for e in range(kh):
                    w[o][c][e] = [float(v) for v in data[at:at + kw]]
                    at += kw
        left, right = turn_columns(build(w, O, C, n, m))
        print("%.8f" % stretch_of(left))
        shrink = []
        for col in left:
            size = sum(v * v for v in col) ** 0.5
            shrink.append(bound / size if size > bound else 1.0)
        cut = [[[[0.0] * kw for _ in range(kh)] for _ in range(C)] for _ in range(O)]
        for o in range(O):
            for c in range(C):
                for e in range(kh):
                    for f in range(kw):
                        r, q = o * n * m, (c * n + e) * m + f
                        cut[o][c][e][f] = sum(a[r] * s * b[q] for a, s, b in zip(left, shrink, right))
                    print(" ".join("%.8f" % v for v in cut[o][c][e]))
        print("%.8f" % stretch_of(turn_columns(build(cut, O, C, n, m))[0]))


main()
