import sys
import math


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        head = rows[at].split()
        Q, M, rounds, k = [int(v) for v in head[:4]]
        sigma, rate, reg = [float(v) for v in head[4:]]
        sizes = [int(v) for v in rows[at + 1].split()]
        grade = [int(v) for v in rows[at + 2].split()]
        score = [float(v) for v in rows[at + 3].split()]
        at += 4
        n = len(score)
        report = []

        def one_pass(want):
            g, h, total, start = [0.0] * n, [0.0] * n, 0.0, 0
            for size in sizes:
                mine = list(range(start, start + size))
                start += size
                order = sorted(mine, key=lambda i: (-score[i], i))
                disc = {}
                for place, i in enumerate(order, start=1):
                    disc[i] = 1 / math.log2(1 + place) if place <= k else 0.0
                best = sorted((2 ** grade[i] - 1 for i in mine), reverse=True)
                z = sum(v / math.log2(p + 2) for p, v in enumerate(best) if p < k)
                if z == 0:
                    total += 1
                    continue
                total += sum((2 ** grade[i] - 1) * disc[i] for i in mine) / z
                if not want:
                    continue
                for i in mine:
                    for j in mine:
                        if grade[i] > grade[j]:
                            swap = (2 ** grade[i] - 2 ** grade[j]) * abs(disc[i] - disc[j]) / z
                            p = 1 / (1 + math.exp(max(-300.0, min(300.0, sigma * (score[i] - score[j])))))
                            g[i] += sigma * p * swap
                            g[j] -= sigma * p * swap
                            h[i] += sigma * sigma * p * (1 - p) * swap
                            h[j] += sigma * sigma * p * (1 - p) * swap
            report.append(total / Q)
            return g, h

        for r in range(rounds):
            g, h = one_pass(True)
            if r == 0:
                print(" ".join("%.8f" % v for v in g))
                print(" ".join("%.8f" % v for v in h))
            leaf = [int(v) for v in rows[at + r].split()]
            up, down = [0.0] * M, [reg] * M
            for i in range(n):
                up[leaf[i]] += g[i]
                down[leaf[i]] += h[i]
            print(" ".join("%.8f" % (a / b) for a, b in zip(up, down)))
            for i in range(n):
                score[i] += rate * up[leaf[i]] / down[leaf[i]]
        at += rounds
        one_pass(False)
        print(" ".join("%.8f" % v for v in report))


main()
