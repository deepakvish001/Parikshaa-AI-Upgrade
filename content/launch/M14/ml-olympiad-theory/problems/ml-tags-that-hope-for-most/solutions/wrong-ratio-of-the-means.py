import sys
import numpy as np


def counts(p):
    table = np.zeros((len(p) + 1, len(p) + 1))
    table[0, 0] = 1.0
    for k, q in enumerate(p):
        table[k + 1] = table[k] * (1.0 - q)
        table[k + 1, 1:] += table[k, :-1] * q
    return table


def choose_tags(p, beta):
    n = len(p)
    order = np.argsort(-p, kind="stable")
    first = counts(p[order])
    rest = counts(p[order][::-1])
    square = beta * beta
    value = np.zeros(n + 1)
    value[0] = rest[n, 0]
    for k in range(1, n + 1):
        a = np.arange(k + 1.0)
        b = np.arange(n - k + 1.0)
        share = a[:, None] / (square * (a[:, None] + b) + k)
        value[k] = (1.0 + square) * (first[k, :k + 1] @ share @ rest[n - k, :n - k + 1])
    hoped = np.concatenate(([rest[n, 0]], (1.0 + square) * np.cumsum(p[order]) / (square * p.sum() + np.arange(1, n + 1))))
    best = int(np.argmax(hoped))
    sent = np.zeros(n, dtype=np.int64)
    sent[order[:best]] = 1
    return value[best], sent


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, beta = int(data[at]), float(data[at + 1])
        p = np.array(data[at + 2:at + 2 + n], dtype=np.float64)
        at += 2 + n
        value, sent = choose_tags(p, beta)
        print("%.9f" % value)
        print(" ".join(str(int(v)) for v in sent))


main()
