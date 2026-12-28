import sys
import math


def made(n, d, e, seed):
    rows = []
    for i in range(n):
        row = []
        for j in range(2 * d + e):
            u = ((i + 1) ** 2 * (7919 * j + 104729) + (i + 1) * seed) % 1000003
            if j >= 2 * d:
                row.append((u % 2001) / 10 - 100)
            else:
                power = u // 9 % 18 - 9 if j < d else 8 - 18 * i // n
                row.append((1 + u % 9) * 10.0 ** power)
        rows.append(row)
    return [r[:d] for r in rows], [r[d:2 * d] for r in rows], [r[2 * d:] for r in rows]


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, w, d, e, seed, step = (int(next(data)) for _ in range(6))
        if seed:
            F, G, V = made(n, d, e, seed)
        else:
            F, G, V = ([[float(next(data)) for _ in range(c)] for _ in range(n)] for c in (d, d, e))
        for t in range(n):
            if (t + 1) % step and t != n - 1:
                continue
            scores, parts = [], [[] for _ in range(e)]
            for s in range(max(0, t - w + 1), t + 1):
                score = sum(F[t][x] * G[s][x] for x in range(d))
                scores.append(score)
                for x in range(e):
                    parts[x].append(score * V[s][x])
            total = math.fsum(scores)
            print(" ".join("%.6f" % (math.fsum(p) / total) for p in parts))


main()
