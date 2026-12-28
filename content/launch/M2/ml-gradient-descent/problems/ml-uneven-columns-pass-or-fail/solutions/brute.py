import sys


def solve(A, b):
    m = len(b)
    A = [row[:] + [v] for row, v in zip(A, b)]
    for i in range(m):
        p = max(range(i, m), key=lambda r: abs(A[r][i]))
        A[i], A[p] = A[p], A[i]
        for r in range(m):
            if r != i:
                f = A[r][i] / A[i][i]
                A[r] = [u - f * v for u, v in zip(A[r], A[i])]
    return [A[i][m] / A[i][i] for i in range(m)]


def predict(X, y, Z):
    n, keep = len(X), []
    for j in range(len(X[0])):
        col = [row[j] for row in X]
        if max(col) > min(col):
            mid = sum(col) / n
            keep.append((j, mid, (sum((v - mid) ** 2 for v in col) / n) ** 0.5))
    A = [[(row[j] - mid) / dev for j, mid, dev in keep] for row in X]
    mean = sum(2 * v - 1 for v in y) / n
    m = len(keep)
    left = [[sum(r[i] * r[j] for r in A) / n + (0.001 if i == j else 0) for j in range(m)] for i in range(m)]
    right = [sum(r[i] * (2 * v - 1 - mean) for r, v in zip(A, y)) / n for i in range(m)]
    w = solve(left, right)
    marks = sorted((sum(u * v for u, v in zip(r, w)), v) for r, v in zip(A, y))
    wrong = sum(1 for _, v in marks if v == 0)
    best, cuts = wrong, [marks[0][0] - 1e-6]
    for i, (s, v) in enumerate(marks):
        wrong += 1 if v == 1 else -1
        place = (s + marks[i + 1][0]) / 2 if i + 1 < n else s + 1e-6
        if wrong < best:
            best, cuts = wrong, [place]
        elif wrong == best:
            cuts.append(place)
    cut = cuts[len(cuts) // 2]
    return [1 if sum((row[j] - mid) / dev * v for (j, mid, dev), v in zip(keep, w)) > cut else 0 for row in Z]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, q = (int(x) for x in data[at:at + 3])
        at += 3
        X, y, Z = [], [], []
        for _ in range(n):
            X.append([float(x) for x in data[at:at + d]])
            y.append(int(data[at + d]))
            at += d + 1
        for _ in range(q):
            Z.append([float(x) for x in data[at:at + d]])
            at += d
        print(" ".join(map(str, predict(X, y, Z))))


main()
