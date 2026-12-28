import sys
import math


def loss(X, Y, W1, b1, W2, b2):
    total = 0.0
    for x, y in zip(X, Y):
        hidden = []
        for j in range(len(b1)):
            z = b1[j]
            for i in range(len(x)):
                z += x[i] * W1[i][j]
            hidden.append(math.tanh(z))
        for c in range(len(b2)):
            p = b2[c]
            for j in range(len(hidden)):
                p += hidden[j] * W2[j][c]
            total += (p - y[c]) ** 2
    return total / len(X)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        n, d, h, k = (int(v) for v in data[at:at + 4])
        eps, limit = float(data[at + 4]), float(data[at + 5])
        at += 6
        X, Y = table(n, d), table(n, k)
        W1, b1, W2, b2 = table(d, h), table(1, h), table(h, k), table(1, k)
        claims = [table(d, h), table(1, h), table(h, k), table(1, k)]
        best, where = -1.0, ""
        for name, mine, told in zip(("W1", "b1", "W2", "b2"), (W1, b1, W2, b2), claims):
            for i in range(len(mine)):
                for j in range(len(mine[0])):
                    keep = mine[i][j]
                    mine[i][j] = keep + eps
                    up = loss(X, Y, W1, b1[0], W2, b2[0])
                    mine[i][j] = keep - eps
                    down = loss(X, Y, W1, b1[0], W2, b2[0])
                    mine[i][j] = keep
                    g, c = (up - down) / (2 * eps), told[i][j]
                    r = abs(g - c) / max(abs(g), abs(c), 0.001)
                    if r > best:
                        best = r
                        where = "%s %d" % (name, j) if name[0] == "b" else "%s %d %d" % (name, i, j)
        print("%s %.6f" % (where if best > limit else "none", best))


main()
