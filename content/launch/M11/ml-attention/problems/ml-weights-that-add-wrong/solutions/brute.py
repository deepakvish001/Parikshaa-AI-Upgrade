import sys
import math


def listen_all(Q, K, V):
    W, O = [], []
    for query in Q:
        scores = [sum(a * b for a, b in zip(query, key)) for key in K]
        top = max(scores)
        raised = [math.exp(s - top) for s in scores]
        total = sum(raised)
        weights = [r / total for r in raised]
        W.append(weights)
        O.append([sum(w * value[c] for w, value in zip(weights, V)) for c in range(len(V[0]))])
    return W, O


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(x) for x in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        m, n, d, p = [int(x) for x in data[at:at + 4]]
        at += 4
        Q = table(m, d)
        K = table(n, d)
        V = table(n, p)
        W, O = listen_all(Q, K, V)
        for row in W + O:
            print(" ".join("%.6f" % x for x in row))


main()
