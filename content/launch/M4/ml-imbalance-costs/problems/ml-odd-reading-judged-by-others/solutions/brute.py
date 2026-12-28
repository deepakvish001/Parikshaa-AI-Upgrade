import sys


def solve(a, b):
    d = len(b)
    a = [row[:] + [v] for row, v in zip(a, b)]
    for c in range(d):
        p = max(range(c, d), key=lambda r: abs(a[r][c]))
        a[c], a[p] = a[p], a[c]
        for r in range(d):
            if r != c:
                f = a[r][c] / a[c][c]
                for j in range(c, d + 1):
                    a[r][j] -= f * a[c][j]
    return [a[i][d] / a[i][i] for i in range(d)]


def odd_scores(readings, ridge):
    d = len(readings[0])
    scores = []
    for i, x in enumerate(readings):
        others = readings[:i] + readings[i + 1:]
        m = len(others)
        mean = [sum(r[j] for r in others) / m for j in range(d)]
        cov = [[sum((r[a] - mean[a]) * (r[b] - mean[b]) for r in others) / (m - 1) for b in range(d)] for a in range(d)]
        for j in range(d):
            cov[j][j] += ridge
        gap = [x[j] - mean[j] for j in range(d)]
        scores.append(sum(g * v for g, v in zip(gap, solve(cov, gap))))
    return scores


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, ridge = data[at:at + 3]
        at += 3
        readings = [data[at + i * d:at + (i + 1) * d] for i in range(n)]
        at += n * d
        for s in odd_scores(readings, ridge):
            print("%.6f" % (s + 0.0))


main()
