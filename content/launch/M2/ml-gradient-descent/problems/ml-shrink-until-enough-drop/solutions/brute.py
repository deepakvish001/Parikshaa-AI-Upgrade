import sys


def loss(rows, w):
    total = 0.0
    for row in rows:
        r = sum(x * v for x, v in zip(row, w)) - row[-1]
        total += (1 + r * r) ** 0.5 - 1
    return total / len(rows)


def one(rows, w, s0, q, c, most):
    d = len(w)
    g = [0.0] * d
    for row in rows:
        r = sum(x * v for x, v in zip(row, w)) - row[-1]
        for j in range(d):
            g[j] += row[j] * r / (1 + r * r) ** 0.5 / len(rows)
    now = loss(rows, w)
    size = sum(v * v for v in g)
    if size == 0:
        return 0.0, now
    s = s0
    for _ in range(most + 1):
        new = loss(rows, [v - s * u for v, u in zip(w, g)])
        if new <= now - c * s * size:
            return s, new
        s *= q
    return 0.0, now


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, p = (int(x) for x in data[at:at + 3])
        s0, q, c = (float(x) for x in data[at + 3:at + 6])
        most = int(data[at + 6])
        at += 7
        rows = []
        for _ in range(n):
            rows.append([float(x) for x in data[at:at + d + 1]])
            at += d + 1
        for _ in range(p):
            w = [float(x) for x in data[at:at + d]]
            at += d
            print("%.9f %.9f" % one(rows, w, s0, q, c, most))


main()
