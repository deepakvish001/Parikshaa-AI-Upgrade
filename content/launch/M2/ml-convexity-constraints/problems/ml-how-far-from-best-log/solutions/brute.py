import sys


def floor_of(X, y, lam, r):
    low, high = -1e7, 1e7
    for j in range(len(X[0])):
        push = abs(sum(X[i][j] * r[i] for i in range(len(r))))
        if push > 0:
            low, high = max(low, -lam / push), min(high, lam / push)
    for _ in range(200):
        s = (low + high) / 2
        slope = sum(a * b for a, b in zip(y, r)) - s * sum(b * b for b in r)
        if slope > 0:
            low = s
        else:
            high = s
    z = [high * b for b in r]
    return sum(a * b for a, b in zip(y, z)) - sum(b * b for b in z) / 2


def main():
    data = [float(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        n, d, K = (int(x) for x in data[at:at + 3])
        lam = data[at + 3]
        at += 4
        y = data[at:at + n]
        at += n
        X = []
        for _ in range(n):
            X.append(data[at:at + d])
            at += d
        best = None
        for _ in range(K):
            w = data[at:at + d]
            at += d
            r = [a - sum(p * q for p, q in zip(row, w)) for a, row in zip(y, X)]
            cost = sum(b * b for b in r) / 2 + lam * sum(abs(v) for v in w)
            here = floor_of(X, y, lam, r)
            best = here if best is None else max(best, here)
            print("%.9f %.9f %.9f" % (cost, best, cost - best))


main()
