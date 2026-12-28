import sys


def dot(a, b):
    return sum(p * q for p, q in zip(a, b))


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        head = read().split()
        n, d, steps, k = map(int, head[:4])
        lam = float(head[4])
        rows, labels = [], []
        for _ in range(n):
            values = list(map(float, read().split()))
            rows.append(values[:d])
            labels.append(values[d])
        limit = (1 / lam) ** 0.5
        w = [0.0] * d
        for t in range(1, steps + 1):
            push = [0.0] * d
            for i in map(int, read().split()):
                if labels[i] * dot(w, rows[i]) < 1 - 1e-9:
                    for j in range(d):
                        push[j] += labels[i] * rows[i][j]
            eta = 1 / (lam * t)
            w = [(t - 1) / t * w[j] + eta * push[j] / k for j in range(d)]
            length = dot(w, w) ** 0.5
            if length > limit:
                w = [v * limit / length for v in w]
        cost = lam * dot(w, w) / 2
        for row, label in zip(rows, labels):
            cost += max(0.0, 1 - label * dot(w, row)) / n
        print(" ".join("%.9f" % (v + 0.0) for v in [cost] + w))


main()
