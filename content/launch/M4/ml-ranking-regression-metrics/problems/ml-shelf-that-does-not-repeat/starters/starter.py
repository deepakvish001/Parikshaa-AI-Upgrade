import sys
import numpy as np


def fresh_shelves(vectors, cands, rel, lam, k):
    pass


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
