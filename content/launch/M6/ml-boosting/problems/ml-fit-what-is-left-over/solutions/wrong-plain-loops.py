import sys
import numpy as np


def fit_leftovers(x, y, rate, M, ask):
    pairs = sorted(zip(x.tolist(), y.tolist()))
    xs = [p[0] for p in pairs]
    n = len(xs)
    mean = sum(p[1] for p in pairs) / n
    r = [p[1] - mean for p in pairs]
    ask = ask.tolist()
    out = [mean] * len(ask)
    places = [i for i in range(n - 1) if xs[i] != xs[i + 1]]
    if not places:
        return out
    for _ in range(M):
        total = sum(r)
        squares = sum(v * v for v in r)
        run = 0.0
        bad = []
        for i in range(n - 1):
            run += r[i]
            if xs[i] != xs[i + 1]:
                bad.append((squares - run * run / (i + 1) - (total - run) ** 2 / (n - i - 1)) / n)
        least = min(bad)
        k = next(k for k, b in enumerate(bad) if b - least < 1e-9)
        i = places[k]
        low = sum(r[:i + 1])
        a, b = low / (i + 1), (total - low) / (n - i - 1)
        cut = (xs[i] + xs[i + 1]) / 2
        r = [v - rate * a for v in r[:i + 1]] + [v - rate * b for v in r[i + 1:]]
        out = [v + rate * (a if q <= cut else b) for v, q in zip(out, ask)]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, rounds, rate = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        x = np.array(data[at:at + n], dtype=np.int64)
        at += n
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        ask = np.array(data[at:at + q], dtype=np.int64)
        at += q
        out = fit_leftovers(x, y, rate, rounds, ask)
        print(" ".join("%.9f" % v for v in out))


main()
