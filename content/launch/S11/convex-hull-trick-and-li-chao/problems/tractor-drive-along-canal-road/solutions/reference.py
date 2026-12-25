import sys


def hire_costs(n, q, x, fee, rate, p, h):
    # Return a list with the smallest cost for each farmer.
    big = 4 * 10**18
    best = [big] * q
    for side in (1, -1):
        points = sorted({h[j] + side * p[j] for j in range(q)})
        size = len(points)
        slope = [0] * (4 * size)
        base = [big] * (4 * size)
        where = {t: i for i, t in enumerate(points)}
        tractors = sorted(range(n), key=lambda i: side * x[i])
        farmers = sorted(range(q), key=lambda j: side * p[j])
        k = 0
        for j in farmers:
            while k < n and side * x[tractors[k]] <= side * p[j]:
                i = tractors[k]
                k += 1
                m, b = rate[i], fee[i] - rate[i] * side * x[i]
                node, lo, hi = 1, 0, size - 1
                while True:
                    mid = (lo + hi) // 2
                    if m * points[mid] + b < slope[node] * points[mid] + base[node]:
                        m, slope[node] = slope[node], m
                        b, base[node] = base[node], b
                    if lo == hi:
                        break
                    if m * points[lo] + b < slope[node] * points[lo] + base[node]:
                        node, hi = 2 * node, mid
                    else:
                        node, lo = 2 * node + 1, mid + 1
            t = h[j] + side * p[j]
            at = where[t]
            node, lo, hi = 1, 0, size - 1
            value = big
            while True:
                value = min(value, slope[node] * t + base[node])
                if lo == hi:
                    break
                mid = (lo + hi) // 2
                if at <= mid:
                    node, hi = 2 * node, mid
                else:
                    node, lo = 2 * node + 1, mid + 1
            best[j] = min(best[j], value)  # viz: ask
    return best


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, q = d[0], d[1]
    cut = 2 + 3 * n
    x, fee, rate = d[2:cut:3], d[3:cut:3], d[4:cut:3]
    p, h = d[cut::2], d[cut + 1::2]
    print(*hire_costs(n, q, x, fee, rate, p, h))


main()
