import sys
import math


def fit_clouds(x, means, spread, rounds):
    n, k = len(x), len(means)
    weights = [1.0 / k] * k
    means = [list(m) for m in means]
    covs = [(spread, 0.0, spread) for _ in range(k)]
    history = []
    while True:
        score, shares = 0.0, []
        for a, b in x:
            logs = []
            for w, m, (xx, xy, yy) in zip(weights, means, covs):
                det = xx * yy - xy * xy
                u, v = a - m[0], b - m[1]
                dist = (yy * u * u - 2 * xy * u * v + xx * v * v) / det
                logs.append(math.log(w) - math.log(2 * math.pi * math.sqrt(det)) - dist / 2)
            top = max(logs)
            total = sum(math.exp(v - top) for v in logs)
            score += top + math.log(total)
            shares.append([math.exp(v - top) / total for v in logs])
        history.append(score)
        if len(history) > rounds:
            return history, weights, means, covs
        for j in range(k):
            r = [row[j] for row in shares]
            size = sum(r)
            ma = sum(s * p[0] for s, p in zip(r, x)) / size
            mb = sum(s * p[1] for s, p in zip(r, x)) / size
            xx = sum(s * (p[0] - ma) ** 2 for s, p in zip(r, x)) / size
            xy = sum(s * (p[0] - ma) * (p[1] - mb) for s, p in zip(r, x)) / size
            yy = sum(s * (p[1] - mb) ** 2 for s, p in zip(r, x)) / size
            weights[j], means[j], covs[j] = size / n, [ma, mb], (xx, xy, yy)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, rounds, spread = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        flat = [float(v) for v in data[at:at + 2 * (n + k)]]
        at += 2 * (n + k)
        pairs = list(zip(flat[::2], flat[1::2]))
        history, weights, means, covs = fit_clouds(pairs[:n], pairs[n:], spread, rounds)
        print(" ".join("%.6f" % v for v in history))
        for w, m, c in zip(weights, means, covs):
            print(" ".join("%.6f" % v for v in (w, m[0], m[1], c[0], c[1], c[2])))


main()
