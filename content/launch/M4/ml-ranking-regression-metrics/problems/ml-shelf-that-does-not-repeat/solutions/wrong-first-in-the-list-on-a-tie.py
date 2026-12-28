import sys
import numpy as np


def fresh_shelves(vectors, cands, rel, lam, k):
    size = np.sqrt((vectors * vectors).sum(axis=1, keepdims=True))
    unit = vectors / np.where(size == 0, 1.0, size)
    S, C = cands.shape
    rows = np.arange(S)
    x = unit[cands]
    closest = np.zeros((S, C))
    free = np.ones((S, C), dtype=bool)
    pages = np.zeros((S, k), dtype=np.int64)
    for step in range(k):
        value = np.where(free, lam * rel - (1 - lam) * closest, -np.inf)
        top = value.max(axis=1, keepdims=True)
        number = np.where(value >= top - 1e-9, cands, len(vectors))
        spot = (number < len(vectors)).argmax(axis=1)
        pages[:, step] = cands[rows, spot]
        free[rows, spot] = False
        new = np.einsum("scd,sd->sc", x, x[rows, spot])
        closest = new if step == 0 else np.maximum(closest, new)
    coverage = len(np.unique(pages)) / len(vectors)
    if k == 1:
        return pages, coverage, 0.0
    y = unit[pages]
    alike = y @ y.transpose(0, 2, 1)
    i, j = np.triu_indices(k, 1)
    return pages, coverage, float((1 - alike[:, i, j]).mean())


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols, kind):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=kind).reshape(rows, cols)
        at += rows * cols
        return out

    out = []
    for _ in range(int(data[0])):
        m, d, S, C, k = [int(v) for v in table(1, 5, np.int64)[0]]
        lam = float(table(1, 1, np.float64)[0, 0])
        vectors = table(m, d, np.int64)
        cands = table(S, C, np.int64)
        rel = table(S, C, np.float64)
        pages, coverage, variety = fresh_shelves(vectors, cands, rel, lam, k)
        out += [" ".join(map(str, page)) for page in pages.tolist()]
        out.append("%.6f %.6f" % (coverage, variety))
    print("\n".join(out))


main()
