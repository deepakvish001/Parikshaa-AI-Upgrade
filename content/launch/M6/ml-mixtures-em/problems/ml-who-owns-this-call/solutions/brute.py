import sys
import math


def share_calls(x, weights, means, variances):
    shares, score = [], 0.0
    for row in x:
        logs = []
        for w, mu, var in zip(weights, means, variances):
            if w == 0:
                logs.append(None)
                continue
            total = math.log(w)
            for a, m, v in zip(row, mu, var):
                total -= 0.5 * (math.log(2 * math.pi * v) + (a - m) ** 2 / v)
            logs.append(total)
        out = []
        for mine in logs:
            if mine is None:
                out.append(0.0)
                continue
            against = 0.0
            for other in logs:
                if other is not None:
                    gap = other - mine
                    against += math.exp(gap) if gap < 700 else math.inf
            out.append(1.0 / against)
        top = max(range(len(out)), key=lambda j: out[j])
        score += logs[top] - math.log(out[top])
        shares.append(out)
    return shares, score


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = table(n, d)
        weights = table(1, k)[0]
        means = table(k, d)
        variances = table(k, d)
        shares, score = share_calls(x, weights, means, variances)
        print("%.6f" % score)
        for row in shares:
            print(" ".join("%.6f" % v for v in row))


main()
