import sys


def lengths_of(w0, a, b, scale):
    d, k, r = len(w0), len(w0[0]), len(a)
    v = [[w0[i][j] + scale * sum(b[i][q] * a[q][j] for q in range(r)) for j in range(k)] for i in range(d)]
    return v, [sum(v[i][j] ** 2 for i in range(d)) ** 0.5 for j in range(k)]


def loss_at(w0, a, b, m, scale, xs, ys, fixed):
    v, n = lengths_of(w0, a, b, scale)
    if fixed is not None:
        n = fixed
    total = 0.0
    for x, y in zip(xs, ys):
        for i in range(len(v)):
            out = sum(m[j] * v[i][j] / n[j] * x[j] for j in range(len(x)))
            total += (out - y[i]) ** 2
    return total / 2 / len(xs)


def main():
    data = sys.stdin.read().split()
    data.reverse()

    def table(rows, cols):
        return [[float(data.pop()) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(data.pop())):
        d, k, r, count = (int(data.pop()) for _ in range(4))
        alpha, lr, mode = float(data.pop()), float(data.pop()), data.pop()
        w0, a, b, m = table(d, k), table(r, k), table(d, r), table(1, k)
        xs, ys = table(count, k), table(count, d)
        scale = alpha / r
        fixed = lengths_of(w0, a, b, scale)[1] if mode == "frozen" else None

        def look():
            return loss_at(w0, a, b, m[0], scale, xs, ys, fixed)

        before = look()
        h = 0.001
        slopes = []
        for group in (m, a, b):
            slope = []
            for row in group:
                line = []
                for j in range(len(row)):
                    keep = row[j]
                    seen = []
                    for move in (-2, -1, 1, 2):
                        row[j] = keep + move * h
                        seen.append(look())
                    row[j] = keep
                    line.append((seen[0] - 8 * seen[1] + 8 * seen[2] - seen[3]) / (12 * h))
                slope.append(line)
            slopes.append(slope)
        m, a, b = [[[v - lr * g for v, g in zip(p, q)] for p, q in zip(group, slope)] for group, slope in zip((m, a, b), slopes)]
        after = loss_at(w0, a, b, m[0], scale, xs, ys, None)
        print("%.8f %.8f" % (before, after))
        for slope in slopes:
            for row in slope:
                print(" ".join("%.8f" % g for g in row))


main()
