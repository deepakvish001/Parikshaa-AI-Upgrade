import math
import sys
import numpy as np


def meaning_scores(vectors, originals, simples, human):
    rows = vectors.tolist()
    M = len(originals)
    size = [math.sqrt(sum(a * a for a in r)) for r in rows]
    unit = [[a / s for a in r] if s > 0 else r for r, s in zip(rows, size)]
    seen = [0] * len(rows)
    for x in originals:
        for w in set(x.tolist()):
            seen[w] += 1
    weight = [math.log((M + 1) / (c + 1)) for c in seen]
    known = {}

    def alike(u, v):
        key = (u, v) if u < v else (v, u)
        if key not in known:
            dot = 0.0
            for a, b in zip(unit[u], unit[v]):
                dot += a * b
            known[key] = max(dot, 0.0)
        return known[key]

    def side(words, others):
        top = below = plain = 0.0
        for u in words:
            best = 0.0
            for v in others:
                s = alike(u, v)
                if s > best:
                    best = s
            top += weight[u] * best
            below += weight[u]
            plain += best
        return top / below if below > 0 else plain / len(words)

    f = []
    for x, y in zip(originals, simples):
        x, y = x.tolist(), y.tolist()
        if not y:
            f.append(0.0)
            continue
        r, p = side(x, y), side(y, x)
        f.append(2 * p * r / (p + r) if p + r > 0 else 0.0)
    if max(f) - min(f) < 1e-9 or np.ptp(human) == 0:
        return f, 0.0
    a, b = np.array(f) - np.mean(f), human - human.mean()
    return f, a @ b / np.sqrt((a @ a) * (b @ b))


def main():
    data = sys.stdin.read().split()
    at = 1

    def text():
        nonlocal at
        size = int(data[at])
        at += 1 + size
        return np.array(data[at - size:at], dtype=np.int64)

    for _ in range(int(data[0])):
        V, d, M = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        vectors = np.array(data[at:at + V * d], dtype=np.float64).reshape(V, d)
        at += V * d
        originals, simples = [], []
        for _ in range(M):
            originals.append(text())
            simples.append(text())
        human = np.array(data[at:at + M], dtype=np.float64)
        at += M
        f, rho = meaning_scores(vectors, originals, simples, human)
        print(" ".join("%.6f" % v for v in list(f) + [rho]))


main()
