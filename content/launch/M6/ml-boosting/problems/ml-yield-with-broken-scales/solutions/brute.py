import sys


def middle(values):
    s = sorted(values)
    k = len(s)
    return s[k // 2] if k % 2 else (s[k // 2 - 1] + s[k // 2]) / 2


def predict(X, y, X_new):
    n, p = len(X), len(X[0])
    least = max(5, n // 25)
    lines = []
    for j in range(p):
        s = sorted(row[j] for row in X)
        lines.append(sorted(set(s[n * k // 20] for k in range(1, 20))))
    band = [[sum(1 for c in lines[j] if row[j] > c) for row in X] for j in range(p)]
    now = [middle(y)] * n
    out = [middle(y)] * len(X_new)
    for _ in range(300):
        miss = [a - b for a, b in zip(y, now)]
        side = [(v > 0) - (v < 0) for v in miss]
        total = sum(side)
        best = (1e-9, None, None)
        for j in range(p):
            pull = [0] * 21
            size = [0] * 21
            for b, s in zip(band[j], side):
                pull[b] += s
                size[b] += 1
            a = c = 0
            for k in range(len(lines[j])):
                a += pull[k]
                c += size[k]
                if least <= c <= n - least:
                    gain = a * a / c + (total - a) ** 2 / (n - c) - total * total / n
                    if gain > best[0]:
                        best = (gain, j, k)
        _, j, k = best
        if j is None:
            break
        low = 0.1 * middle([v for v, b in zip(miss, band[j]) if b <= k])
        high = 0.1 * middle([v for v, b in zip(miss, band[j]) if b > k])
        now = [v + (low if b <= k else high) for v, b in zip(now, band[j])]
        out = [v + (low if row[j] <= lines[j][k] else high) for v, row in zip(out, X_new)]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, p = (int(v) for v in data[at + 1:at + 4])
        at += 4
        X, y, X_new = [], [], []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + p]])
            y.append(float(data[at + p]))
            at += p + 1
        for _ in range(m):
            X_new.append([float(v) for v in data[at:at + p]])
            at += p
        for v in predict(X, y, X_new):
            print("%.4f" % v)


main()
