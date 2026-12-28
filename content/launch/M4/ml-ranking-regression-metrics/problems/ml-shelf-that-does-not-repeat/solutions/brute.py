import sys
import math


def like(a, b):
    top = sum(x * y for x, y in zip(a, b))
    size = sum(x * x for x in a) * sum(y * y for y in b)
    return top / math.sqrt(size) if size else 0.0


def fresh_shelves(vectors, cands, rel, lam, k):
    pages = []
    variety = 0.0
    for toys, r in zip(cands, rel):
        left = dict(zip(toys, r))
        page = []
        while len(page) < k:
            value = {}
            for a in left:
                worst = max(like(vectors[a], vectors[b]) for b in page) if page else 0.0
                value[a] = lam * left[a] - (1 - lam) * worst
            top = max(value.values())
            pick = min(a for a in value if value[a] >= top - 1e-9)
            page.append(pick)
            del left[pick]
        pages.append(page)
        far = [1 - like(vectors[page[i]], vectors[page[j]]) for i in range(k) for j in range(i)]
        variety += sum(far) / len(far) if far else 0.0
    seen = set(a for page in pages for a in page)
    return pages, len(seen) / len(vectors), variety / len(pages)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols, kind):
        nonlocal at
        out = [[kind(x) for x in data[at + i * cols:at + i * cols + cols]] for i in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        m, d, S, C, k = table(1, 5, int)[0]
        lam = table(1, 1, float)[0][0]
        vectors = table(m, d, int)
        cands = table(S, C, int)
        rel = table(S, C, float)
        pages, coverage, variety = fresh_shelves(vectors, cands, rel, lam, k)
        for page in pages:
            print(*page)
        print("%.6f %.6f" % (coverage, variety))


main()
