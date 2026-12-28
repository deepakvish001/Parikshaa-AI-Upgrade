import sys
import math


def bounce(i, n):
    if n == 1:
        return 0
    while i < 0 or i >= n:
        if i < 0:
            i = -i
        if i >= n:
            i = 2 * (n - 1) - i
    return i


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        sigma, s = float(data[at + 2]), float(data[at + 3])
        at += 4
        img = [[int(x) for x in data[at + i * W:at + (i + 1) * W]] for i in range(H)]
        at += H * W
        r = math.ceil(3 * sigma)
        raw = {k: math.exp(-k * k / (2 * sigma * sigma)) for k in range(-r, r + 1)}
        whole = sum(raw[u] * raw[v] for u in raw for v in raw)
        for i in range(H):
            rows = [(bounce(i + u, H), raw[u]) for u in raw]
            line = []
            for j in range(W):
                cols = [(bounce(j + v, W), raw[v]) for v in raw]
                total = 0.0
                for a, wa in rows:
                    for b, wb in cols:
                        total += wa * wb * img[a][b]
                line.append("%.6f" % ((1 - s) * img[i][j] + s * total / whole))
            print(" ".join(line))


main()
