import sys
import math


def strengths(W):
    if len(W) < len(W[0]):
        W = [list(c) for c in zip(*W)]
    cols = [list(c) for c in zip(*W)]
    for _ in range(60):
        moved = False
        for i in range(len(cols)):
            for j in range(i + 1, len(cols)):
                a, b = cols[i], cols[j]
                p = sum(x * x for x in a)
                q = sum(y * y for y in b)
                c = sum(x * y for x, y in zip(a, b))
                if c * c <= 1e-28 * p * q or c == 0:
                    continue
                moved = True
                angle = 0.5 * math.atan2(2 * c, p - q)
                u, v = math.cos(angle), math.sin(angle)
                cols[i] = [u * x + v * y for x, y in zip(a, b)]
                cols[j] = [u * y - v * x for x, y in zip(a, b)]
        if not moved:
            break
    return sorted((sum(x * x for x in c) for c in cols), reverse=True)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, eps, batch = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        W = []
        for _ in range(m):
            W.append([float(v) for v in data[at:at + n]])
            at += n
        squares = strengths(W)
        total = sum(squares)
        for k in range(1, len(squares) + 1):
            error = math.sqrt(sum(squares[k:]) / total) if total > 0 else 0.0
            if error <= eps + 1e-9:
                break
        pair, thick = k * (m + n), m * n
        print("%d %d %d %.6f" % (k, 1 if pair < thick else 0, batch * min(pair, thick), error))


main()
