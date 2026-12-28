import sys
import math


def times(A, B):
    return [[sum(a * B[k][j] for k, a in enumerate(row)) for j in range(len(B[0]))] for row in A]


def shared_attention(X, WQ, WK, WV, H, G):
    s = len(WQ[0]) // H
    Q, K, V = times(X, WQ), times(X, WK), times(X, WV)
    out = [[] for _ in X]
    for h in range(H):
        g = h // (H // G)
        for i in range(len(X)):
            q = Q[i][h * s:h * s + s]
            scores = []
            for j in range(i + 1):
                k = K[j][g * s:g * s + s]
                scores.append(sum(a * b for a, b in zip(q, k)) / math.sqrt(s))
            top = max(scores)
            w = [math.exp(x - top) for x in scores]
            total = sum(w)
            for c in range(s):
                out[i].append(sum(w[j] * V[j][g * s + c] for j in range(i + 1)) / total)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = [[float(x) for x in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, d, H, G, s = (int(x) for x in data[at:at + 5])
        at += 5
        X = table(n, d)
        WQ = table(d, H * s)
        WK = table(d, G * s)
        WV = table(d, G * s)
        for row in shared_attention(X, WQ, WK, WV, H, G):
            print(" ".join("%.6f" % v for v in row))


main()
