import sys
import numpy as np
from bisect import insort

TABLE = {}


def table(X):
    # All squared distances between the points, made once for each X.
    if TABLE.get("X") is not X:
        G = X @ X.T
        own = np.diag(G)
        TABLE["X"], TABLE["D"] = X, (own[:, None] + own[None, :] - 2 * G).tolist()
    return TABLE["D"]


def walk(dist, links, s, L):
    pool = [(dist[s], s)]
    known = {s}
    opened = set()
    while True:
        now = next((i for _, i in pool if i not in opened), None)
        if now is None:
            break
        opened.add(now)
        for j in links[now]:
            if j not in known:
                known.add(j)
                insort(pool, (dist[j], j))
        del pool[L:]
    return [i for _, i in pool], opened


def search(X, links, s, q, L):
    dist = ((X - q) ** 2).sum(axis=1).tolist()
    return walk(dist, links, s, L)


def prune(X, links, p, cands, tenths, R):
    D = table(X)
    mine = D[p]
    C = set(cands) | links[p]
    C.discard(p)
    left = sorted((mine[x], x) for x in C)
    keep = set()
    sq = tenths * tenths
    while left:
        c = left[0][1]
        keep.add(c)
        if len(keep) == R:
            break
        row = D[c]
        left = [e for e in left[1:] if sq * row[e[1]] > 100 * e[0]]
    links[p] = keep


def build(X, order, R, L, tenths):
    n = len(X)
    links = [set((i + j) % n for j in range(1, min(R, n - 1) + 1)) for i in range(n)]
    D = table(X)
    s = int(np.argmin([sum(row) for row in D]))
    graphs = []
    for a in (10, tenths):
        for p in order:
            _, opened = walk(D[p], links, s, L)
            links[p] = set()
            prune(X, links, p, opened, a, R)
            for j in links[p]:
                links[j].add(p)
                if len(links[j]) > R:
                    prune(X, links, j, (), a, R)
        graphs.append([set(o) for o in links])
    return s, graphs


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
