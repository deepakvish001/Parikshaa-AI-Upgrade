import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, m = [int(v) for v in data[at:at + 4]]
        at += 4
        rows, kinds = [], []
        for _ in range(n):
            rows.append([float(v) for v in data[at:at + d]])
            kinds.append(int(data[at + d]) - 1)
            at += d + 1
        mean = [sum(r[j] for r in rows) / n for j in range(d)]
        wide = []
        for j in range(d):
            v = math.sqrt(sum((r[j] - mean[j]) ** 2 for r in rows) / n)
            wide.append(v if v > 1e-9 * (1 + abs(mean[j])) else 1.0)
        scaled = [[1.0] + [(r[j] - mean[j]) / wide[j] for j in range(d)] for r in rows]
        W = [[0.0] * (d + 1) for _ in range(K)]
        for _ in range(200):
            down = [[0.0] * (d + 1) for _ in range(K)]
            for x, c in zip(scaled, kinds):
                s = [sum(a * b for a, b in zip(w, x)) for w in W]
                top = max(s)
                e = [math.exp(v - top) for v in s]
                total = sum(e)
                for k in range(K):
                    miss = e[k] / total - (1 if k == c else 0)
                    row = down[k]
                    for j in range(d + 1):
                        row[j] += miss * x[j]
            for k in range(K):
                for j in range(d + 1):
                    W[k][j] -= 1.5 * down[k][j] / n
        answers = []
        for _ in range(m):
            x = [1.0] + [(float(data[at + j]) - mean[j]) / wide[j] for j in range(d)]
            at += d
            s = [sum(a * b for a, b in zip(w, x)) for w in W]
            answers.append(s.index(max(s)) + 1)
        print(" ".join(map(str, answers)))


main()
