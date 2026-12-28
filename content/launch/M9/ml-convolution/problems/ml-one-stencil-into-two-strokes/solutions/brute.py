import sys
import math


def closest(K):
    kh, kw = len(K), len(K[0])
    G = [[float(sum(K[i][a] * K[i][b] for i in range(kh))) for b in range(kw)] for a in range(kw)]
    trace = sum(G[a][a] for a in range(kw))
    if trace == 0:
        return [[0.0] * kw for _ in range(kh)]
    G = [[v / trace for v in row] for row in G]
    for _ in range(25):
        G = [[sum(G[a][m] * G[m][b] for m in range(kw)) for b in range(kw)] for a in range(kw)]
        trace = sum(G[a][a] for a in range(kw))
        G = [[v / trace for v in row] for row in G]
    return [[sum(K[i][m] * G[m][j] for m in range(kw)) for j in range(kw)] for i in range(kh)]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        kh, kw, H, W = data[at:at + 4]
        at += 4
        K = [data[at + i * kw:at + (i + 1) * kw] for i in range(kh)]
        at += kh * kw
        image = [data[at + i * W:at + (i + 1) * W] for i in range(H)]
        at += H * W
        P = closest(K)
        error = math.sqrt(sum((K[i][j] - P[i][j]) ** 2 for i in range(kh) for j in range(kw)))
        print("yes" if error < 1e-6 else "no", "%.6f" % error)
        for r in range(H - kh + 1):
            row = []
            for c in range(W - kw + 1):
                row.append(sum(P[i][j] * image[r + i][c + j] for i in range(kh) for j in range(kw)))
            print(" ".join("%.6f" % v for v in row))


main()
