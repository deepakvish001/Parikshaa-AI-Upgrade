import sys


def one(v, step, a, pull):
    z = (v / step - a) / (1 / step + pull)
    if z > 0:
        return z
    z = (v / step + a) / (1 / step + pull)
    return z if z < 0 else 0.0


def size(z):
    return sum(x * x for x in z) ** 0.5


def second_move(v, group, step, a, b, c):
    new = [0.0] * len(v)
    for g in set(group):
        at = [j for j in range(len(v)) if group[j] == g]
        low, high = 0.0, size([v[j] for j in at]) + 1.0
        for _ in range(100):
            mid = (low + high) / 2
            if mid == 0:
                break
            if size([one(v[j], step, a, b + c / mid) for j in at]) > mid:
                low = mid
            else:
                high = mid
        for j in at:
            new[j] = one(v[j], step, a, b + c / high)
    return new


def misses(X, y, w):
    return [sum(p * q for p, q in zip(row, w)) - r for row, r in zip(X, y)]


def train(X, y, group, step, a, b, c, rounds):
    n, d = len(X), len(X[0])
    w = [0.0] * d
    for _ in range(rounds):
        e = misses(X, y, w)
        v = [w[j] - step * sum(e[i] * X[i][j] for i in range(n)) / n for j in range(d)]
        w = second_move(v, group, step, a, b, c)
    cost = sum(x * x for x in misses(X, y, w)) / (2 * n)
    cost += a * sum(abs(x) for x in w) + b / 2 * sum(x * x for x in w)
    for g in set(group):
        cost += c * size([w[j] for j in range(d) if group[j] == g])
    return w, cost


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, rounds = (int(x) for x in data[at:at + 3])
        step, a, b, c = (float(x) for x in data[at + 3:at + 7])
        at += 7
        group = [int(x) for x in data[at:at + d]]
        at += d
        y = [float(x) for x in data[at:at + n]]
        at += n
        X = []
        for _ in range(n):
            X.append([float(x) for x in data[at:at + d]])
            at += d
        w, cost = train(X, y, group, step, a, b, c, rounds)
        print(" ".join("%.9f" % x for x in w))
        print("%.9f" % cost)


main()
