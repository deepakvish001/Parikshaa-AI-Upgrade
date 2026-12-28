import sys
import math


def rms(tables):
    flat = [v for table in tables for row in table for v in row]
    return math.sqrt(sum(v * v for v in flat) / len(flat))


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        shape = [int(v) for v in rows[at].split()][1:]
        steps, cap, d, eps1, eps2 = [float(v) for v in rows[at + 1].split()]
        steps = int(steps)
        at += 2
        h, m, n = ([1, 1] + shape)[-3:]

        def tables(text):
            v = [float(z) for z in text.split()]
            return [[[v[(a * m + i) * n + j] for j in range(n)] for i in range(m)] for a in range(h)]

        x = tables(rows[at])
        at += 1
        by_row = [[0.0] * m for _ in range(h)]
        by_col = [[0.0] * n for _ in range(h)]
        plain = [0.0] * n
        for step in range(1, steps + 1):
            g = tables(rows[at])
            at += 1
            new = step ** (-0.8)
            u = []
            for a in range(h):
                s = [[v * v + eps1 for v in row] for row in g[a]]
                if len(shape) == 1:
                    for j in range(n):
                        plain[j] = (1 - new) * plain[j] + new * s[0][j]
                    u.append([[g[a][0][j] / math.sqrt(plain[j]) for j in range(n)]])
                    continue
                for i in range(m):
                    by_row[a][i] = (1 - new) * by_row[a][i] + new * sum(s[i])
                for j in range(n):
                    by_col[a][j] = (1 - new) * by_col[a][j] + new * sum(s[i][j] for i in range(m))
                total = sum(by_row[a])
                u.append([[g[a][i][j] / math.sqrt(by_row[a][i] * by_col[a][j] / total) for j in range(n)] for i in range(m)])
            size = rms(u)
            rate = min(cap, 1 / math.sqrt(step)) * max(eps2, rms(x))
            shrink = size / d if size > d else 1.0
            x = [[[x[a][i][j] - rate * u[a][i][j] / shrink for j in range(n)] for i in range(m)] for a in range(h)]
            print("%.8f %.8f" % (rate, size))
        print(" ".join("%.8f" % v for table in x for row in table for v in row))


main()
