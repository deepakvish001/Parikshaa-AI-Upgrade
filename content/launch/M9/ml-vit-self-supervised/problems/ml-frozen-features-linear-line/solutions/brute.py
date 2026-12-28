import sys
import math


def solve(a, b):
    size = len(a)
    for i in range(size):
        p = max(range(i, size), key=lambda r: abs(a[r][i]))
        a[i], a[p], b[i], b[p] = a[p], a[i], b[p], b[i]
        for r in range(size):
            if r != i and a[r][i] != 0:
                f = a[r][i] / a[i][i]
                a[r] = [x - f * y for x, y in zip(a[r], a[i])]
                b[r] = [x - f * y for x, y in zip(b[r], b[i])]
    return [[x / a[i][i] for x in b[i]] for i in range(size)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, D, K = [int(x) for x in data[at:at + 4]]
        at += 4

        def rows(count):
            nonlocal at
            got = [[float(x) for x in data[at + r * D:at + (r + 1) * D]] for r in range(count)]
            at += count * D
            return got

        train = rows(n)
        labels = [int(x) for x in data[at:at + n]]
        at += n
        unseen = rows(m)
        for j in range(D):
            mean = sum(r[j] for r in train) / n
            spread = math.sqrt(sum((r[j] - mean) ** 2 for r in train) / n)
            if spread < 1e-9 * max(1.0, abs(mean)):
                spread = 1.0
            for r in train + unseen:
                r[j] = (r[j] - mean) / spread
        train = [r + [1.0] for r in train]
        unseen = [r + [1.0] for r in unseen]
        S = D + 1
        a = [[sum(r[i] * r[j] for r in train) + (1e-6 * n if i == j else 0) for j in range(S)] for i in range(S)]
        b = [[sum(r[i] for r, c in zip(train, labels) if c == k) for k in range(K)] for i in range(S)]
        w = solve(a, b)
        out = []
        for r in unseen:
            score = [sum(r[i] * w[i][k] for i in range(S)) for k in range(K)]
            out.append(score.index(max(score)))
        print(" ".join(map(str, out)))


main()
