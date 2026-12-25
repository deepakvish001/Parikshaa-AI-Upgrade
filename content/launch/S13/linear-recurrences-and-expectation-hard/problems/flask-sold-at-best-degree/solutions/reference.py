import sys
from bisect import bisect_left
from math import gcd


def best_plans(price, cost, starts):
    # cost[i] is the gas at degree i (cost[0] is not used). Return a list of pairs (X, Y).
    n = len(price) - 1
    h = [0] * (n + 1)
    for i in range(1, n):
        h[i + 1] = 2 * h[i] - h[i - 1] + 2 * cost[i]
    y = [a - b for a, b in zip(price, h)]
    hull = []
    for i in range(n + 1):
        if price[i] < 0:
            continue
        while len(hull) > 1:
            a, b = hull[-2], hull[-1]
            if (y[b] - y[a]) * (i - b) > (y[i] - y[b]) * (b - a):
                break
            hull.pop()
        hull.append(i)  # viz: site
    answer = []
    for s in starts:
        at = bisect_left(hull, s)
        b = hull[at]
        if b == s:
            answer.append((price[s], 1))
            continue
        a = hull[at - 1]
        top = (y[a] + h[s]) * (b - a) + (y[b] - y[a]) * (s - a)
        g = gcd(top, b - a)
        answer.append((top // g, (b - a) // g))
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    price = data[2 : n + 3]
    cost = [0] + data[n + 3 : 2 * n + 2]
    for x, y in best_plans(price, cost, data[2 * n + 2 : 2 * n + 2 + q]):
        print(x, y)


main()
