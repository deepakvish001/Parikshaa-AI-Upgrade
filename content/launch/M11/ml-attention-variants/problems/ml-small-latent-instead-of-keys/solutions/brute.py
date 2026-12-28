import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(x) for x in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, r, H, d, e, m = (int(x) for x in data[at:at + 6])
        at += 6
        C, WK, WV, Q = table(n, r), table(r, H * d), table(r, H * e), table(m, H * d)
        seen = [int(x) for x in data[at:at + m]]
        at += m
        for j in range(m):
            row = []
            for h in range(H):
                scores, values = [], []
                for s in range(seen[j]):
                    key = [sum(C[s][i] * WK[i][h * d + x] for i in range(r)) for x in range(d)]
                    values.append([sum(C[s][i] * WV[i][h * e + x] for i in range(r)) for x in range(e)])
                    scores.append(sum(Q[j][h * d + x] * key[x] for x in range(d)) / math.sqrt(d))
                top = max(scores)
                weight = [math.exp(x - top) for x in scores]
                total = sum(weight)
                for x in range(e):
                    row.append(sum(w * v[x] for w, v in zip(weight, values)) / total)
            print(" ".join("%.6f" % x for x in row))


main()
