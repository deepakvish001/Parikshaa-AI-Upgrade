import sys
import math


def even(part, eps):
    length = math.sqrt(sum(x * x for x in part))
    if length < eps:
        length = eps
    return [x / length for x in part]


def even_attention(Q, K, V, g, eps):
    H = len(g)
    s, p = len(Q[0]) // H, len(V[0]) // H
    out = []
    for row in Q:
        answer = []
        for h in range(H):
            q = even(row[h * s:(h + 1) * s], eps)
            scores = []
            for key in K:
                k = even(key[h * s:(h + 1) * s], eps)
                scores.append(g[h] * sum(a * b for a, b in zip(q, k)))
            top = max(scores)
            w = [math.exp(x - top) for x in scores]
            for c in range(p):
                answer.append(sum(a * v[h * p + c] for a, v in zip(w, V)) / sum(w))
        out.append(answer)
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
        n, m, H, s, p = (int(x) for x in data[at:at + 5])
        eps = float(data[at + 5])
        at += 6
        g = table(1, H)[0]
        Q = table(n, H * s)
        K = table(m, H * s)
        V = table(m, H * p)
        for row in even_attention(Q, K, V, g, eps):
            print(" ".join("%.6f" % v for v in row))


main()
