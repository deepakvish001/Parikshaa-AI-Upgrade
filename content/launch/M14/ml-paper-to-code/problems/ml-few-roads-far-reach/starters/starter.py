import sys
import numpy as np


def search(X, links, s, q, L):
    return [s], {s}


def prune(X, links, p, cands, tenths, R):
    pass


def build(X, order, R, L, tenths):
    n = len(X)
    links = [set() for _ in range(n)]
    return 0, [links, links]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, R, L, tenths, m, k = (int(v) for v in data[at:at + 7])
        at += 7
        X = data[at:at + n * d].reshape(n, d)
        at += n * d
        order = data[at:at + n].tolist()
        at += n
        Q = data[at:at + m * d].reshape(m, d)
        at += m * d
        s, graphs = build(X, order, R, L, tenths)
        out.append(str(s))
        for g in graphs:
            out.append(" ".join(str(int(v)) for v in [sum(len(o) for o in g)] + sorted(g[s])))
        hits = 0
        for q in Q:
            found, opened = search(X, graphs[-1], s, q, L)
            found = [int(v) for v in found[:k]]
            out.append(" ".join(str(v) for v in [len(opened)] + found))
            true = np.argsort(((X - q) ** 2).sum(axis=1), kind="stable")[:k].tolist()
            hits += len(set(true) & set(found))
        out.append(str(hits))
    print("\n".join(out))


main()
