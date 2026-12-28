import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        cols = [[float(v) for v in data[at + j:at + n * d:d]] for j in range(d)]
        at += n * d
        units = []
        for col in cols:
            if min(col) == max(col):
                units.append([0.0] * n)
                continue
            m = math.fsum(col) / n
            s = math.sqrt(math.fsum((v - m) ** 2 for v in col) / n)
            units.append([(v - m) / s for v in col])
        K = [[math.fsum(a * b for a, b in zip(u, v)) / n for v in units] for u in units]
        for j in range(d):
            K[j][j] += lam
        for i in range(d):
            out = []
            for j in range(d):
                if i == j:
                    out.append(1.0)
                    continue
                B = [row[:] for row in K]
                left = list(range(d))
                for k in range(d):
                    if k in (i, j):
                        continue
                    left.remove(k)
                    for a in left:
                        f = B[a][k] / B[k][k]
                        for b in left:
                            B[a][b] -= f * B[k][b]
                out.append(B[i][j] / math.sqrt(B[i][i] * B[j][j]))
            print(" ".join("%.6f" % v for v in out))


main()
