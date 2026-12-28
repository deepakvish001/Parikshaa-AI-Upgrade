import sys


def main():
    rows = [[float(v) for v in r.split()] for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1

    def take(count):
        nonlocal at
        got = rows[at:at + count]
        at += count
        return got

    def show(row):
        print(" ".join("%.6f" % v for v in row))

    for _ in range(int(rows[0][0])):
        n, d, h, m = (int(v) for v in take(1)[0])
        xs, ys, w1, b1, w2, b2 = take(n), take(n), take(d), take(1)[0], take(h), take(1)[0]
        g1 = [[0.0] * h for _ in range(d)]
        c1 = [0.0] * h
        g2 = [[0.0] * m for _ in range(h)]
        c2 = [0.0] * m
        loss = 0.0
        for x, y in zip(xs, ys):
            z = [b1[j] + sum(x[i] * w1[i][j] for i in range(d)) for j in range(h)]
            miss = []
            for c in range(m):
                p = b2[c]
                for j in range(h):
                    if z[j] > 0:
                        p += z[j] * w2[j][c]
                miss.append(p - y[c])
            for c in range(m):
                loss += miss[c] ** 2 / 2
                c2[c] += miss[c]
            for j in range(h):
                if z[j] > 0:
                    back = 0.0
                    for c in range(m):
                        g2[j][c] += z[j] * miss[c]
                        back += w2[j][c] * miss[c]
                    c1[j] += back
                    for i in range(d):
                        g1[i][j] += x[i] * back
        show([loss / n])
        for row in g1 + [c1] + g2 + [c2]:
            show([v / n for v in row])


main()
