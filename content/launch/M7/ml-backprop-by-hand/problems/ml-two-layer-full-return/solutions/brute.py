import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, h, k = (int(v) for v in data[at:at + 4])
        at += 4
        X, W1, b1 = table(n, d), table(d, h), table(1, h)[0]
        W2, b2, y = table(h, k), table(1, k)[0], [int(v) for v in table(1, n)[0]]
        loss = 0.0
        d1 = [[0.0] * h for _ in range(d + 1)]
        d2 = [[0.0] * k for _ in range(h + 1)]
        for x, right in zip(X, y):
            z = [b1[u] + sum(x[i] * W1[i][u] for i in range(d)) for u in range(h)]
            out = [max(0.0, v) for v in z]
            s = [b2[c] + sum(out[u] * W2[u][c] for u in range(h)) for c in range(k)]
            top = max(s)
            e = [math.exp(v - top) for v in s]
            share = [v / sum(e) for v in e]
            loss += (top - s[right] + math.log(sum(e))) / n
            for u in range(h + 1):
                came = out[u] if u < h else 1.0
                for c in range(k):
                    d2[u][c] += came * (share[c] - (c == right)) / n
            for u in range(h):
                if z[u] <= 0:
                    continue
                effect = sum(share[c] * W2[u][c] for c in range(k)) - W2[u][right]
                for i in range(d + 1):
                    d1[i][u] += (x[i] if i < d else 1.0) * effect / n
        for row in [[loss]] + d1 + d2:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
