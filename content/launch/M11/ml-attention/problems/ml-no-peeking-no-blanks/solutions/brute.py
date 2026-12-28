import sys
import math


def careful_batch(Q, K, V, lengths):
    out = []
    for b, real in enumerate(lengths):
        T = len(Q[b])
        first = T - real
        rows = [[0.0] * len(V[b][0]) for _ in range(T)]
        for i in range(first, T):
            scores = []
            for j in range(first, i + 1):
                total = sum(x * y for x, y in zip(Q[b][i], K[b][j]))
                scores.append(total / math.sqrt(len(Q[b][i])))
            top = max(scores)
            raised = [math.exp(s - top) for s in scores]
            whole = sum(raised)
            for j, r in enumerate(raised):
                for c, x in enumerate(V[b][first + j]):
                    rows[i][c] += r / whole * x
        out.append(rows)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def block(B, T, cols):
        nonlocal at
        out = []
        for _ in range(B):
            text = []
            for _ in range(T):
                text.append([float(x) for x in data[at:at + cols]])
                at += cols
            out.append(text)
        return out

    for _ in range(int(data[0])):
        B, T, d, m = [int(x) for x in data[at:at + 4]]
        at += 4
        lengths = [int(x) for x in data[at:at + B]]
        at += B
        Q = block(B, T, d)
        K = block(B, T, d)
        V = block(B, T, m)
        for text in careful_batch(Q, K, V, lengths):
            for row in text:
                print(" ".join("%.6f" % x for x in row))


main()
