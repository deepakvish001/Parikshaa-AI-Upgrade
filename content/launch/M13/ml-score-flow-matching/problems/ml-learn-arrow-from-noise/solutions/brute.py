import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        m, d, L, b = [int(next(data)) for _ in range(4)]

        def row(k, kind=float):
            return [kind(next(data)) for _ in range(k)]

        sigmas = row(L)
        photos = [row(d) for _ in range(m)]
        pick, level = row(b, int), row(b, int)
        E = [row(d) for _ in range(b)]
        S = [row(d) for _ in range(b)]
        losses = [[] for _ in range(L)]
        clean = []
        for i in range(b):
            sg = sigmas[level[i]]
            p = photos[pick[i]]
            y = [p[c] + sg * E[i][c] for c in range(d)]
            lesson = [(p[c] - y[c]) / sg ** 2 for c in range(d)]
            logs = [-sum((y[c] - q[c]) ** 2 for c in range(d)) / (2 * sg ** 2) for q in photos]
            top = max(logs)
            chance = [math.exp(v - top) for v in logs]
            whole = sum(chance)
            best = [sum(r * (q[c] - y[c]) for r, q in zip(chance, photos)) / whole / sg ** 2 for c in range(d)]
            losses[level[i]].append([sg ** 2 * sum((g - h) ** 2 for g, h in zip(arrow, lesson)) for arrow in (S[i], best)])
            clean.append([y[c] + sg ** 2 * S[i][c] for c in range(d)])
        for got in losses:
            print("%.6f %.6f" % tuple(sum(g[k] for g in got) / max(1, len(got)) for k in (0, 1)))
        for c in clean:
            print(" ".join("%.6f" % v for v in c))


main()
