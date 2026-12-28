import sys
import math


def log_add(a, b):
    if a < b:
        a, b = b, a
    return a if b == -math.inf else a + math.log1p(math.exp(b - a))


def bill(n, b, sigma, epochs, delta):
    steps = epochs * n // b
    q = b / n
    best = math.inf
    for order in range(2, 65):
        total = -math.inf
        for k in range(order + 1):
            if b == n and k < order:
                continue
            term = math.log(math.comb(order, k)) + k * math.log(q) + (k * k - k) / (2 * sigma * sigma)
            if k < order:
                term += (order - k) * math.log((n - b) / n)
            total = log_add(total, term)
        best = min(best, (steps * total + math.log(1 / delta)) / (order - 1))
    return best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, m, lot = (int(v) for v in data[at:at + 3])
        cap, sigma, rate = (float(v) for v in data[at + 3:at + 6])
        at += 6
        theta = [float(v) for v in data[at:at + p]]
        u = [float(v) for v in data[at + p:at + 2 * p]]
        at += 2 * p
        total = [sigma * cap * v for v in u]
        for _ in range(m):
            g = [float(v) for v in data[at:at + p]]
            at += p
            size = math.sqrt(sum(v * v for v in g))
            for j in range(p):
                total[j] += g[j] if size <= cap else g[j] * cap / size
        print(*["%.8f" % (theta[j] - rate * total[j] / lot) for j in range(p)])
        count, delta = int(data[at]), float(data[at + 1])
        at += 2
        right, odd = [], None
        for i in range(count):
            n, b, s, epochs, said = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3]), float(data[at + 4])
            at += 5
            right.append(bill(n, b, s, epochs, delta))
            if abs(right[-1] - said) > 0.05:
                odd = (i + 1, n, b, epochs, said)
        print(*["%.8f" % v for v in right])
        i, n, b, epochs, said = odd
        low, high = 0.25, 70.0
        while high - low > 1e-11:
            mid = (low + high) / 2
            if bill(n, b, mid, epochs, delta) > said:
                low = mid
            else:
                high = mid
        print("%d %.8f" % (i, low))


main()
