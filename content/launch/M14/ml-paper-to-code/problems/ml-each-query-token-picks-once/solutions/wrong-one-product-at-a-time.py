import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        V, d, M, docs, queries, nq, k, marks = [int(next(data)) for _ in range(8)]
        punct = [int(next(data)) for _ in range(marks)]
        E = [[float(next(data)) for _ in range(d)] for _ in range(V)]
        P = [[float(next(data)) for _ in range(d)] for _ in range(M)]

        def vector(w, p):
            x = [a + b for a, b in zip(E[w], P[p])]
            size = sum(v * v for v in x) ** 0.5
            return [v / size for v in x]

        kept, total = [], 0
        for _ in range(docs):
            words = [int(next(data)) for _ in range(int(next(data)))]
            kept.append([vector(w, p) for p, w in enumerate(words) if w not in punct])
            total += len(kept[-1])
        print(total)
        for _ in range(queries):
            words = [int(next(data)) for _ in range(int(next(data)))]
            words = (words + [0] * nq)[:nq]
            asked = [vector(w, p) for p, w in enumerate(words)]
            found = []
            for number, rows in enumerate(kept):
                if not rows:
                    continue
                score = 0.0
                for q in asked:
                    best = -2.0
                    for x in rows:
                        dot = 0.0
                        for a, b in zip(q, x):
                            dot += a * b
                        if dot > best:
                            best = dot
                    score += best
                found.append((-round(score, 9), number, score))
            found = sorted(found)[:k]
            print(len(found), *[f[1] for f in found])
            print(" ".join("%.8f" % f[2] for f in found))


main()
