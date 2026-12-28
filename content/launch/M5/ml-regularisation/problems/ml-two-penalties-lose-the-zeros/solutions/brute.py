import sys


def nearest(v, s, a, b):
    def price(u):
        return (u - v) ** 2 / (2 * s) + a * abs(u) + b * u * u / 2
    best = 0.0
    for sign in (1, -1):
        # on one side the price is a parabola: (u - v) / s + sign * a + b * u = 0
        u = (v / s - sign * a) / (1 / s + b)
        if u * sign > 0 and price(u) < price(best):
            best = u
    return best


def train_two_penalties(X, y, lam, mix, step, steps):
    n, d = len(X), len(X[0])
    w = [0.0] * d
    for _ in range(steps):
        miss = [sum(p * q for p, q in zip(row, w)) - goal for row, goal in zip(X, y)]
        slope = [sum(X[i][j] * miss[i] for i in range(n)) / n for j in range(d)]
        w = [nearest(w[j] - step * slope[j], step, lam * mix, lam * (1 - mix)) for j in range(d)]
    return w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        lam, mix, step, steps = float(data[at + 2]), float(data[at + 3]), float(data[at + 4]), int(data[at + 5])
        at += 6
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        w = train_two_penalties(X, y, lam, mix, step, steps)
        error = sum((goal - sum(p * q for p, q in zip(row, w))) ** 2 for row, goal in zip(X, y)) / (2 * n)
        cost = error + lam * mix * sum(abs(v) for v in w) + lam * (1 - mix) / 2 * sum(v * v for v in w)
        print(" ".join("%.9f" % (v + 0.0) for v in w))
        print("%d %.9f" % (sum(1 for v in w if abs(v) <= 1e-12), cost))


main()
