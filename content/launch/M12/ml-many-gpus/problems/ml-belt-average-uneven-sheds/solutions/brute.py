import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, steps = (int(v) for v in data[at:at + 4])
        lr = float(data[at + 4])
        at += 5 + k
        w = [float(v) for v in data[at:at + d]]
        at += d
        rows = []
        for _ in range(n):
            row = [float(v) for v in data[at:at + d + 1]]
            if data[at + d + 1] == "1":
                rows.append((row[:d], row[d]))
            at += d + 2
        for _ in range(steps if rows else 0):
            pull = [0.0] * d
            for x, target in rows:
                miss = sum(a * b for a, b in zip(x, w)) - target
                for j in range(d):
                    pull[j] += 2 * miss * x[j]
            w = [w[j] - lr * pull[j] / len(rows) for j in range(d)]
        loss = 0.0
        for x, target in rows:
            loss += (sum(a * b for a, b in zip(x, w)) - target) ** 2 / len(rows)
        print(" ".join("%.6f" % v for v in w + [loss]))


main()
