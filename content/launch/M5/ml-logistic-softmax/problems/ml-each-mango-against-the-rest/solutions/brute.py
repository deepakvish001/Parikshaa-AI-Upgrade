import sys
import math


def learn(rows, yes, steps, rate):
    n, d = len(rows), len(rows[0])
    base, w = 0.0, [0.0] * d
    for _ in range(steps):
        down_b, down = 0.0, [0.0] * d
        for x, y in zip(rows, yes):
            s = base + sum(w[j] * x[j] for j in range(d))
            p = 1 / (1 + math.exp(-s)) if s > -700 else 0.0
            down_b += p - y
            for j in range(d):
                down[j] += (p - y) * x[j]
        base -= rate * down_b / n
        for j in range(d):
            w[j] -= rate * down[j] / n
    return base, w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, m, steps = [int(v) for v in data[at:at + 5]]
        rate = float(data[at + 5])
        at += 6
        rows, kinds = [], []
        for _ in range(n):
            rows.append([float(v) for v in data[at:at + d]])
            kinds.append(int(data[at + d]))
            at += d + 1
        models = [learn(rows, [1 if k == c else 0 for c in kinds], steps, rate) for k in range(1, K + 1)]
        for _ in range(m):
            x = [float(v) for v in data[at:at + d]]
            at += d
            scores = [base + sum(w[j] * x[j] for j in range(d)) for base, w in models]
            top = max(scores)
            answer = 0
            if top >= 0:
                answer = 1
                while scores[answer - 1] < top - 1e-9:
                    answer += 1
            print("%d %.9f" % (answer, top))


main()
