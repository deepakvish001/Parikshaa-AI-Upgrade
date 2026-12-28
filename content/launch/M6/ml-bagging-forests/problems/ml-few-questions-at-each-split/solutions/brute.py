import sys


def spread(v):
    mid = sum(v) / len(v)
    return sum((a - mid) ** 2 for a in v)


def solve(X, y, order, m):
    n = len(y)
    found, turned, looked = [], 0, 0
    for f in order:
        if looked == m:
            break
        turned += 1
        values = sorted(set(row[f] for row in X))
        if len(values) == 1:
            continue
        looked += 1
        for a, b in zip(values, values[1:]):
            cut = (a + b) / 2
            left = [c for row, c in zip(X, y) if row[f] <= cut]
            right = [c for row, c in zip(X, y) if row[f] > cut]
            found.append((f, cut, (spread(y) - spread(left) - spread(right)) / n))
    if not found:
        return -1, 0.0, 0.0, turned
    top = max(fall for _, _, fall in found)
    f, cut, _ = min(c for c in found if c[2] > top - 1e-9)
    return f, cut, top, turned


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + p]])
            at += p
        y = [int(v) for v in data[at:at + n]]
        at += n
        order = [int(v) for v in data[at:at + p]]
        at += p
        f, cut, fall, turned = solve(X, y, order, m)
        print("%d %.6f %.6f %d" % (f, cut, abs(fall), turned))


main()
