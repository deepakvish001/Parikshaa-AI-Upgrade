import sys
import numpy as np


def like(a, b):
    top = size_a = size_b = 0
    for x, y in zip(a, b):
        top += x * y
        size_a += x * x
        size_b += y * y
    return top / (size_a * size_b) ** 0.5 if size_a and size_b else 0.0


def fresh_shelves(vectors, cands, rel, lam, k):
    vectors, cands, rel = vectors.tolist(), cands.tolist(), rel.tolist()
    pages = []
    variety = 0.0
    for toys, r in zip(cands, rel):
        page = []
        while len(page) < k:
            best, pick = -1e9, -1
            for a, ra in zip(toys, r):
                if a in page:
                    continue
                worst = max(like(vectors[a], vectors[b]) for b in page) if page else 0.0
                value = lam * ra - (1 - lam) * worst
                if value > best + 1e-9 or (value >= best - 1e-9 and a < pick):
                    best, pick = max(best, value), a
            page.append(pick)
        pages.append(page)
        far = [1 - like(vectors[page[i]], vectors[page[j]]) for i in range(k) for j in range(i)]
        variety += sum(far) / len(far) if far else 0.0
    seen = set(a for page in pages for a in page)
    return np.array(pages), len(seen) / len(vectors), variety / len(pages)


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
