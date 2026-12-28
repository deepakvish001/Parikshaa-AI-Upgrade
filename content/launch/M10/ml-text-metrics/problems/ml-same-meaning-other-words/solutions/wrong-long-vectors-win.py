import sys
import numpy as np


def weighted(best, w):
    total = w.sum()
    return best @ w / total if total > 0 else best.mean()


def meaning_scores(vectors, originals, simples, human):
    V, M = len(vectors), len(originals)
    size = np.linalg.norm(vectors, axis=1, keepdims=True)
    unit = vectors / np.where(size > 0, size, 1.0)
    alike = np.maximum(vectors @ vectors.T, 0.0)
    seen = np.zeros(V)
    for x in originals:
        seen[np.unique(x)] += 1
    weight = np.log((M + 1) / (seen + 1))
    f = np.zeros(M)
    for i, (x, y) in enumerate(zip(originals, simples)):
        if len(y) == 0:
            continue
        block = alike[np.ix_(x, y)]
        r = weighted(block.max(axis=1), weight[x])
        p = weighted(block.max(axis=0), weight[y])
        if p + r > 0:
            f[i] = 2 * p * r / (p + r)
    if np.ptp(f) < 1e-9 or np.ptp(human) == 0:
        return f, 0.0
    a, b = f - f.mean(), human - human.mean()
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
