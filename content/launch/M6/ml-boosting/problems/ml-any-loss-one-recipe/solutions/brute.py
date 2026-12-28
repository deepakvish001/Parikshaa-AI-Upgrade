import sys
import math


def total(q, gaps, v):
    return sum(q * (x - v) if x >= v else (100 - q) * (v - x) for x in gaps)


def flat_ends(q, gaps):
    costs = [total(q, gaps, v) for v in gaps]
    low = min(costs)
    good = [v for v, c in zip(gaps, costs) if c <= low + 1e-7]
    return min(good), max(good)


def one_round(kind, p, y, F, leaf, L):
    n = len(y)
    pulls = []
    for i in range(n):
        d = y[i] - F[i]
        if kind == "squared":
            r = d
        elif kind == "absolute":
            r = 1.0 if d > 0 else -1.0 if d < 0 else 0.0
        elif kind == "pinball":
            r = p / 100 if d > 0 else p / 100 - 1 if d < 0 else 0.0
        elif kind == "huber":
            r = p if d > p else -p if d < -p else d
        else:
            r = y[i] - chance(F[i])
        pulls.append(r)
    steps = []
    for k in range(L):
        rows = [i for i in range(n) if leaf[i] == k]
        gaps = [y[i] - F[i] for i in rows]
        if not rows:
            v = 0.0
        elif kind == "squared":
            v = sum(gaps) / len(gaps)
        elif kind == "pinball":
            v = flat_ends(p, gaps)[0]
        elif kind == "logistic":
            low = sum(chance(F[i]) * chance(-F[i]) for i in rows)
            v = 0.0 if low < 1e-12 else sum(pulls[i] for i in rows) / low
        else:
            a, b = flat_ends(50, gaps)
            v = (a + b) / 2
            if kind == "huber":
                v += sum(max(-p, min(p, x - v)) for x in gaps) / len(gaps)
        steps.append(v)
    return pulls, steps


def chance(z):
    if z >= 0:
        return 1 / (1 + math.exp(-z))
    return math.exp(z) / (1 + math.exp(z))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        kind, p, n, L = data[at], float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        y = [float(x) for x in data[at:at + n]]
        F = [float(x) for x in data[at + n:at + 2 * n]]
        leaf = [int(x) for x in data[at + 2 * n:at + 3 * n]]
        at += 3 * n
        pulls, steps = one_round(kind, p, y, F, leaf, L)
        print(" ".join("%.6f" % x for x in pulls))
        print(" ".join("%.6f" % x for x in steps))


main()
