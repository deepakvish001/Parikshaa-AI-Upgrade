import sys
from math import exp, log, sqrt


def times(row, mat):
    return [sum(row[i] * mat[i][j] for i in range(len(row))) for j in range(len(mat[0]))]


def log_softmax(z):
    top = max(z)
    total = log(sum(exp(x - top) for x in z))
    return [x - top - total for x in z]


def score(words, n, E, u, Wq, Wk, Wv, U):
    h = len(U)
    Q, K, W = [], [], []
    for t, w in enumerate(words):
        x = [e + t * s for e, s in zip(E[w], u)]
        Q.append(times(x, Wq))
        K.append(times(x, Wk))
        W.append(times(x, Wv))
    total = 0.0
    for t in range(n - 1, len(words) - 1):
        raw = [sum(a * b for a, b in zip(Q[t], K[j])) / sqrt(h) for j in range(t + 1)]
        att = [exp(x) for x in log_softmax(raw)]
        o = [sum(att[j] * W[j][c] for j in range(t + 1)) for c in range(h)]
        total += log_softmax(times(o, U))[words[t + 1]]
    return total


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(k):
        nonlocal at
        at += k
        return data[at - k:at]

    def table(r, c):
        return [[float(x) for x in take(c)] for _ in range(r)]

    for _ in range(int(take(1)[0])):
        V, d, h, n, M = map(int, take(5))
        prompt = [int(x) for x in take(n)]
        endings = []
        for _ in range(M):
            m = int(take(1)[0])
            endings.append([int(x) for x in take(m)])
        E, u = table(V, d), table(1, d)[0]
        Wq, Wk, Wv, U = table(d, h), table(d, h), table(d, h), table(h, V)
        for e in endings:
            print("%.6f" % score(prompt + e, n, E, u, Wq, Wk, Wv, U))


main()
